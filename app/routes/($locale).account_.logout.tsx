import {redirect, type ActionFunctionArgs} from '@shopify/remix-oxygen';

// if we dont implement this, /account/logout will get caught by account.$.tsx to do login
export async function loader() {
  return redirect('/');
}

export async function action({context}: ActionFunctionArgs) {
  // Clear all session data on logout
  context.session.unset('customerAccessToken');

  // Logout from customer account
  // Use keepSession: true if you want to keep other custom session data
  return context.customerAccount.logout();
}
