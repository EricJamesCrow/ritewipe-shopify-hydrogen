import {
  useNonce,
  Seo,
  getSeoMeta,
  Analytics,
  getShopAnalytics,
  Script,
} from '@shopify/hydrogen';
import {OkendoProvider, getOkendoProviderData} from '@okendo/shopify-hydrogen';
import {
  defer,
  type SerializeFrom,
  type LoaderFunctionArgs,
} from '@shopify/remix-oxygen';
import {
  Links,
  Meta,
  type MetaFunction,
  Outlet,
  Scripts,
  LiveReload,
  useMatches,
  useRouteError,
  useLoaderData,
  ScrollRestoration,
  isRouteErrorResponse,
  type ShouldRevalidateFunction,
} from '@remix-run/react';
import favicon from '../public/favicon.svg';
import resetStyles from './styles/reset.css';
import appStyles from './styles/app.css';
import {Layout} from '~/components/Layout';
import NotFound from '~/components/NotFound';
import {ShopifyInbox} from '~/components/ShopifyInbox';
import {CustomAnalytics} from '~/components/CustomAnalytics';

// Analytics
import {GoogleGTM} from '~/components/GoogleGTM';
import {seoPayload} from '~/lib/seo.server';
import {shallowIntentChecker} from 'sanity/structure';

// Shopify Apps

/**
 * This is important to avoid re-fetching root queries on sub-navigations
 */
export const shouldRevalidate: ShouldRevalidateFunction = ({
  formMethod,
  currentUrl,
  nextUrl,
}) => {
  // revalidate when a mutation is performed e.g add to cart, login...
  if (formMethod && formMethod !== 'GET') {
    return true;
  }

  // revalidate when manually revalidating via useRevalidator
  if (currentUrl.toString() === nextUrl.toString()) {
    return true;
  }

  return false;
};

export function links() {
  return [
    {rel: 'stylesheet', href: resetStyles},
    {rel: 'stylesheet', href: appStyles},
    {
      rel: 'preconnect',
      href: 'https://cdn.shopify.com',
    },
    {
      rel: 'preconnect',
      href: 'https://shop.app',
    },
    {rel: 'icon', type: 'image/svg+xml', href: favicon},
    // Preload logo for faster header rendering
    {
      rel: 'preload',
      as: 'image',
      href: 'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Logo-02.png',
    },
  ];
}

/**
 * Access the result of the root loader from a React component.
 */
export const useRootLoaderData = () => {
  const [root] = useMatches();
  return root?.data as SerializeFrom<typeof loader>;
};

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    // {name: 'robots', content: 'noindex, nofollow'}, // prevents search engine indexing
  ];
};

export async function loader({context, request}: LoaderFunctionArgs) {
  const {storefront, customerAccount, cart, admin, env} = context;
  const googleGtmID = context.env.PUBLIC_GOOGLE_GTM_ID;

  // Server-side creation of the Meta _fbc cookie
  const fbclid = new URL(request.url).searchParams.get('fbclid');
  const setCookieHeaders = [];
  if (fbclid) {
    const cookies = request.headers.get('cookie');
    if (cookies && !cookies.includes('_fbc')) {
      const subdomainIndex = 1; // For ritewipe.com
      const creationTime = Date.now();
      const fbcValue = `fb.${subdomainIndex}.${creationTime}.${fbclid}`;
      const expires = new Date(
        Date.now() + 90 * 24 * 60 * 60 * 1000,
      ).toUTCString();
      setCookieHeaders.push(
        `_fbc=${fbcValue}; Expires=${expires}; Path=/; Domain=.${context.env.PUBLIC_CHECKOUT_DOMAIN}; SameSite=Lax`,
      );
    }
  }

  const isLoggedInPromise = customerAccount.isLoggedIn();
  // defer the cart query by not awaiting it
  const cartPromise = cart.get();

  // await the header query (above the fold)
  // TODO: remove this - use sanity instead
  // but we need shop for the seo...?
  const {shop} = await storefront.query(HEADER_QUERY, {
    cache: storefront.CacheLong(),
    variables: {
      headerMenuHandle: 'main-menu', // Adjust to your header menu handle
    },
  });
  const seo = seoPayload.root({shop, url: request.url});

  const sessionCookie = await context.session.commit();
  if (sessionCookie) {
    setCookieHeaders.push(sessionCookie);
  }

  return defer(
    {
      seo,
      cart: cartPromise,
      isLoggedIn: isLoggedInPromise,
      showDiscount: false,
      admin,
      publicStoreDomain: context.env.PUBLIC_STORE_DOMAIN,
      checkoutRootDomain: context.env.PUBLIC_STORE_DOMAIN,
      storefrontAccessToken: context.env.PUBLIC_STOREFRONT_API_TOKEN,
      storefrontRootDomain: context.env.PUBLIC_STORE_DOMAIN,
      shop: getShopAnalytics({
        storefront,
        publicStorefrontId: env.PUBLIC_STOREFRONT_ID,
      }),
      consent: {
        checkoutDomain: env.PUBLIC_CHECKOUT_DOMAIN,
        storefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      },
      googleGtmID,
      brandName: env.PUBLIC_BRAND_NAME,
      brandDomain: env.PUBLIC_BRAND_DOMAIN,
      metricsDomain: env.PUBLIC_METRICS_DOMAIN,
      mobileLogo: env.PUBLIC_MOBILE_LOGO_URL,
      desktopLogo: env.PUBLIC_DESKTOP_LOGO_URL,
      okendoProviderData: getOkendoProviderData({
        context,
        subscriberId: env.OKENDO_SUBSCRIBER_ID,
      }),
    },
    {
      headers: {
        'Set-Cookie': setCookieHeaders.join(', '),
      },
    },
  );
}

export default function App() {
  const nonce = useNonce();
  const data = useLoaderData<typeof loader>();
  const matches = useMatches();
  const isStudioRoute = matches.some((match) =>
    match.pathname.startsWith('/studio'),
  );

  return (
    <html lang="en">
      <head>
        <GoogleGTM id={data.googleGtmID} />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="oke:dc46f674-27d2-4977-8543-68d7d2545af5"
          content="dc46f674-27d2-4977-8543-68d7d2545af5"
        />
        <Seo />
        <Meta />
        <Links />
      </head>
      <body suppressHydrationWarning>
        <OkendoProvider
          nonce={nonce}
          okendoProviderData={data.okendoProviderData}
        >
          <Analytics.Provider
            cart={data.cart}
            shop={data.shop}
            consent={data.consent}
          >
            <Layout {...data}>
              <Outlet />
            </Layout>
            <CustomAnalytics />
          </Analytics.Provider>
        </OkendoProvider>
        {/* {data.preview ? <VisualEditing /> : null} */}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
        <LiveReload nonce={nonce} />
        {/* {!isStudioRoute && (
          <ShopifyInbox
            button={{
              color: '#0047BB',
              style: 'icon',
              horizontalPosition: 'button_right',
              verticalPosition: 'lowest',
              text: 'chat_with_us',
              icon: 'chat_bubble',
            }}
            shop={{
              domain: data.publicStoreDomain,
              id: data.shopifyInboxShopId,
            }}
          />
        )} */}
      </body>
      {/* Google Tag Manager (noscript) - This should go right after <body> tag */}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${data.googleGtmID}`}
          height="0"
          width="0"
          style={{display: 'none', visibility: 'hidden'}}
        />
      </noscript>
    </html>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const rootData = useRootLoaderData();
  const nonce = useNonce();
  let errorMessage = 'Unknown error';
  let errorStatus = 500;

  if (isRouteErrorResponse(error)) {
    errorMessage = error?.data?.message ?? error.data;
    errorStatus = error.status;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <html lang="en" className="h-full bg-gray-50">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="h-full">
        <Layout {...rootData}>
          <NotFound status={errorStatus} message={errorMessage} />
        </Layout>
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
        <LiveReload nonce={nonce} />
      </body>
    </html>
  );
}

const MENU_FRAGMENT = `#graphql
  fragment MenuItem on MenuItem {
    id
    resourceId
    tags
    title
    type
    url
  }
  fragment ChildMenuItem on MenuItem {
    ...MenuItem
  }
  fragment ParentMenuItem on MenuItem {
    ...MenuItem
    items {
      ...ChildMenuItem
    }
  }
  fragment Menu on Menu {
    id
    items {
      ...ParentMenuItem
    }
  }
` as const;

const HEADER_QUERY = `#graphql
  fragment Shop on Shop {
    id
    name
    description
    primaryDomain {
      url
    }
    brand {
      logo {
        image {
          url
        }
      }
    }
  }
  query Header(
    $country: CountryCode
    $headerMenuHandle: String!
    $language: LanguageCode
  ) @inContext(language: $language, country: $country) {
    shop {
      ...Shop
    }
    menu(handle: $headerMenuHandle) {
      ...Menu
    }
  }
  ${MENU_FRAGMENT}
` as const;
