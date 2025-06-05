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

export function Footer({footerNavigation, brandName}: {footerNavigation: TFooter; brandName?: string}) {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="border-t border-gray-200 bg-white"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-100 py-10 text-center">
          <p className="text-sm text-gray-500">&copy; 2025 {brandName || 'RiteWipe'}</p>
        </div>
      </div>
    </footer>
  );
}
