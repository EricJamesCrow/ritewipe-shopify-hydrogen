import {json, redirect, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {
  Form,
  NavLink,
  Outlet,
  useLoaderData,
  type MetaFunction,
} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import {CUSTOMER_DETAILS_QUERY} from '~/graphql/customer-account/CustomerDetailsQuery';
import {useNavigate, useLocation} from 'react-router-dom';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return data?.seo ? [] : [];
};

export function shouldRevalidate() {
  return true;
}

export async function loader({context}: LoaderFunctionArgs) {
  const {data, errors} = await context.customerAccount.query(
    CUSTOMER_DETAILS_QUERY,
  );

  if (errors?.length || !data?.customer) {
    throw new Error('Customer not found');
  }

  const seo = seoPayload.accountLayout();

  return json(
    {customer: data.customer, seo},
    {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Set-Cookie': await context.session.commit(),
      },
    },
  );
}

export default function AccountLayout() {
  const {customer} = useLoaderData<typeof loader>();

  return (
    <div>
      <AccountMenu />
      <Outlet context={{customer}} />
    </div>
  );
}

const tabs = [
  {name: 'Orders', href: '/account/orders'},
  {name: 'Profile', href: '/account/profile'},
  {name: 'Addresses', href: '/account/addresses'},
];

function AccountMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    navigate(event.target.value);
  };

  const currentTab = tabs.find((tab) =>
    location.pathname.startsWith(tab.href),
  )?.href;

  return (
    <header className="flex-1">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="pb-4 pt-10">
          <div className="px-4 sm:px-6 flex justify-between">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Account
            </h1>
            <Logout />
          </div>
          <div className="px-4 sm:px-6">
            <div className="py-6">
              {/* Tabs */}
              <div className="lg:hidden">
                <label htmlFor="selected-tab" className="sr-only">
                  Select a tab
                </label>
                <select
                  id="selected-tab"
                  name="selected-tab"
                  className="mt-1 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-ritewipe-primary sm:text-sm sm:leading-6 focus:outline-none"
                  onChange={handleSelectChange}
                  value={currentTab}
                >
                  {tabs.map((tab) => (
                    <option key={tab.name} value={tab.href}>
                      {tab.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="hidden lg:block">
                <div className="border-b border-gray-200">
                  <nav className="-mb-px flex space-x-8">
                    {tabs.map((tab) => (
                      <NavLink
                        key={tab.name}
                        to={tab.href}
                        className={({isActive}) =>
                          isActive
                            ? 'border-[#CBD5E1] text-ritewipe-primarywhitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium'
                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium'
                        }
                      >
                        {tab.name}
                      </NavLink>
                    ))}
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Logout() {
  return (
    <Form method="POST" action="/account/logout">
      &nbsp;
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-md border border-transparent bg-ritewipe-primary px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-ritewipe-secondary focus:outline-none focus:ring-2 focus:ring-ritewipe-secondary focus:ring-offset-2"
      >
        Sign out
      </button>
    </Form>
  );
}
