import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {type MetaFunction} from '@remix-run/react';
import {EnvelopeIcon, PhoneIcon} from '@heroicons/react/24/outline';
import {useLoaderData, useFetcher} from '@remix-run/react';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.sanityContent) {
    return undefined;
  }
  return [
    {title: `Xandra Swimwear | Contact Us`},
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.sanityContent.data.image.asset.url,
    },
  ];
};

export async function loader({context: {sanity}}: LoaderFunctionArgs) {
  const query = `
    *[_type == "contact"][0]{
      phone,
      email,
      image {
        asset -> {
          url
        }
      },
    }
  `;
  const params = {id: 'contact'};
  const sanityContent = await sanity.loadQuery(query, params);

  return defer({sanityContent});
}

export default function Contact() {
  const {sanityContent} = useLoaderData<typeof loader>();
  const {Form, ...fetcher} = useFetcher();
  const {data}: any = fetcher;
  const formSubmitted = data?.form;
  const formError = data?.error;
  const yyyyMmDd = new Date().toISOString().split('T')[0];

  return (
    <div className="relative bg-white">
      <div className="lg:absolute lg:inset-0 lg:left-1/2">
        <img
          className="h-64 w-full bg-gray-50 object-cover lg:object-top sm:h-80 lg:absolute lg:h-full rounded-none"
          src={sanityContent.data.image.asset.url}
          alt="Contact Us Banner"
          height={500}
          width={500}
          loading="eager"
          style={{aspectRatio: '1:1'}}
          role="presentation"
        />
      </div>
      <div className="pb-24 pt-16 sm:pb-32 sm:pt-24 lg:mx-auto lg:grid lg:grid-cols-2">
        <div className="flex justify-center px-6 lg:px-8">
          <div className="w-full max-w-xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Contact Us
            </h2>
            <dl className="mt-8 space-y-6">
              <dt>
                <span className="sr-only">Phone number</span>
              </dt>
              <dd className="flex text-base">
                <PhoneIcon
                  className="h-6 w-6 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="ml-3">{sanityContent.data.phone}</span>
              </dd>
              <dt>
                <span className="sr-only">Email</span>
              </dt>
              <dd className="flex text-base">
                <EnvelopeIcon
                  className="h-6 w-6 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="ml-3">{sanityContent.data.email}</span>
              </dd>
            </dl>

            <Form action="/api/contact" method="post" className="mt-8">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <fieldset className="sm:col-span-2">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Full name
                  </label>
                  <div className="mt-2.5">
                    <input
                      id="name"
                      name="name"
                      type="name"
                      required
                      className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-600 focus:outline-none sm:text-sm sm:leading-6"
                    />
                  </div>
                </fieldset>
                <fieldset className="sm:col-span-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Email
                  </label>
                  <div className="mt-2.5">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-600 focus:outline-none sm:text-sm sm:leading-6"
                    />
                  </div>
                </fieldset>
                <fieldset className="sm:col-span-2">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Subject
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      autoComplete="off"
                      className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-600 focus:outline-none sm:text-sm sm:leading-6"
                    />
                  </div>
                </fieldset>
                <fieldset className="sm:col-span-2">
                  <div className="flex justify-between text-sm leading-6">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Message
                    </label>
                    <p id="message-description" className="text-gray-400">
                      Max 500 characters
                    </p>
                  </div>
                  <div className="mt-2.5">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      aria-describedby="message-description"
                      className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-600 focus:outline-none sm:text-sm sm:leading-6"
                      defaultValue={''}
                      maxLength={500}
                    />
                  </div>
                </fieldset>
              </div>
              <input type="text" hidden name="date" defaultValue={yyyyMmDd} />
              <div className="mt-10 flex justify-end border-t border-gray-900/10 pt-8">
                <button
                  type="submit"
                  className="rounded-md bg-pink-600 px-3.5 py-2.5 text-center text-sm font-medium text-white shadow-sm hover:bg-pink-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
                >
                  Send message
                </button>
              </div>
            </Form>
            {formSubmitted && (
              <p className="mt-2 text-sm text-green-500">Email sent!</p>
            )}
            {formError && (
              <p className="mt-2 text-sm text-red-500">{formError.message}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
