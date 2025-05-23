import {NavLink, useFetcher} from '@remix-run/react';
import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import type {TFooter} from '~/lib/footer';

export async function loader({context}: LoaderFunctionArgs) {
  const {session} = context;
  const emailMarketingConsent =
    (await session.get('emailMarketingConsent')) || null;
  const subscribedToNewsletter = emailMarketingConsent === 'SUBSCRIBED';
  return json({
    subscribedToNewsletter,
  });
}

export function Footer({footerNavigation}: {footerNavigation: TFooter}) {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="border-t border-gray-200 bg-white"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pb-20 md:py-20">
          <div className="grid grid-cols-1 md:grid-flow-col md:auto-rows-min md:grid-cols-12 md:gap-x-8 md:gap-y-16">
            {/* Image section */}
            <div className="col-span-1 md:col-span-2">
              <img src="" alt="" className="h-8 w-auto" />
            </div>

            {/* Sitemap sections */}
            <div className="col-span-6 mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8 md:col-start-3 md:row-start-1 md:mt-0">
              <div className="grid grid-cols-1 gap-y-12 sm:col-span-2 sm:grid-cols-2 sm:gap-x-8">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">Shop</h3>
                  <ul role="list" className="mt-6 space-y-6">
                    {footerNavigation.shop.map((item) => (
                      <li key={item.name} className="text-sm">
                        <NavLink
                          prefetch="intent"
                          to={`/collections/${item.href}?sort_by=created-descending`}
                          className="text-gray-500 hover:text-gray-600"
                        >
                          {item.name}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900">Company</h3>
                  <ul role="list" className="mt-6 space-y-6">
                    {footerNavigation.company.map((item) => (
                      <li key={item.name} className="text-sm">
                        <NavLink
                          prefetch="intent"
                          to={item.href}
                          className="text-gray-500 hover:text-gray-600"
                        >
                          {item.name}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-900">Connect</h3>
                <ul role="list" className="mt-6 space-y-6">
                  {footerNavigation.connect.map((item) => (
                    <li key={item.name} className="text-sm">
                      <NavLink
                        target="_blank"
                        prefetch="intent"
                        to={item.href}
                        className="text-gray-500 hover:text-gray-600"
                      >
                        {item.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Newsletter section */}
            {/* <Newsletter /> */}
          </div>
        </div>

        <div className="border-t border-gray-100 py-10 text-center">
          <p className="text-sm text-gray-500">&copy; 2024 Xandra Swimwear</p>
        </div>
      </div>
    </footer>
  );
}

function Newsletter() {
  const {Form, ...fetcher} = useFetcher();
  const {data}: any = fetcher;
  const subscribeSuccess = data?.subscriber;
  const subscribeError = data?.error;
  return (
    <div className="mt-12 md:col-span-8 md:col-start-3 md:row-start-2 md:mt-0 lg:col-span-4 lg:col-start-9 lg:row-start-1">
      <h3 className="text-sm font-medium text-gray-900">
        Sign up for our newsletter
      </h3>
      <p className="mt-6 text-sm text-gray-500">
        The latest deals and savings, sent to your inbox weekly.
      </p>
      <Form
        className="mt-2 flex sm:max-w-md"
        method="post"
        action="/api/newsletter"
      >
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          name="email"
          autoComplete="email"
          required
          className="w-full min-w-0 appearance-none rounded-md border border-gray-300 bg-white px-4 py-2 text-base text-gray-900 placeholder-gray-500 shadow-sm focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500"
        />
        <div className="ml-4 flex-shrink-0">
          <button
            type="submit"
            className="flex w-full items-center justify-center rounded-md border border-transparent bg-pink-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
          >
            Sign up
          </button>
        </div>
      </Form>
      {subscribeSuccess && (
        <p className="mt-2 text-sm text-green-500">Thanks for subscribing!</p>
      )}
      {subscribeError && (
        <p className="mt-2 text-sm text-red-500">{subscribeError.message}</p>
      )}
    </div>
  );
}
