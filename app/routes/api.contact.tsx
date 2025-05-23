import invariant from 'tiny-invariant';
import {json, type ActionFunctionArgs} from '@shopify/remix-oxygen';

export async function action({request, context}: ActionFunctionArgs) {
  const formData = await request.formData();

  const fields = Object.fromEntries(formData);

  invariant(fields.name, 'Name is required');
  invariant(fields.email, 'Email is required');
  invariant(fields.subject, 'Subject is required');
  invariant(fields.message, 'Message is required');

  try {
    const data = await sendEmail({fields, context});
    return json({form: data});
  } catch (error) {
    console.error(error);
    return json({error}, {status: 500});
  }
}

async function sendEmail( {fields, context}: {fields: any; context: any} ) {
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${context.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
            from: 'contact@crowdevelopment.io',
            to: 'xandraswimwear@gmail.com',
            subject: `${fields.email}: ${fields.subject}`,
            html: `<p>From: ${fields.name}</p>
                <p>Email: ${fields.email}</p>
                <strong>${fields.message}</strong>`,
        }),
        });
    return res.json();
}