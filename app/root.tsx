import {
  useNonce,
  Seo,
  getSeoMeta,
  Analytics,
  getShopAnalytics,
  Script,
} from '@shopify/hydrogen';
import {
  defer,
  type SerializeFrom,
  type LoaderFunctionArgs,
} from '@shopify/remix-oxygen';
import {VisualEditing} from 'hydrogen-sanity/visual-editing';
import {getClientIPAddress} from 'remix-utils/get-client-ip-address';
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

// Shopify Apps
import { HextomQAB } from './components/HextomQAB';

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
    {
      rel: 'preload',
      as: 'image',
      href: 'https://cdn.shopify.com/s/files/1/0715/4991/files/xandra-mobile-logo.webp',
    },
    {
      rel: 'preload',
      as: 'image',
      href: 'https://cdn.shopify.com/s/files/1/0715/4991/files/xandra-swimwear-logo.webp',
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

async function notFromCali(ip: string | null, key: string) {
  if (!ip) {
    return false;
  }
  try {
    // keep note that you put an 'any' type here
    const geoData: any = await fetch(
      `https://api.ipgeolocation.io/ipgeo?apiKey=${key}&ip=${ip}`,
    ).then((res) => res.json());

    return geoData?.state_prov !== 'California';
  } catch (error) {
    console.error('Error fetching geo data', error);
    return false;
  }
}

// export const meta: MetaFunction<typeof loader> = ({data}) => {
//   if (!data?.seo) {
//     console.error('SEO data is missing');
//     return undefined;
//   }
//   return getSeoMeta(data.seo);
// };

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.header) {
    console.error('CMS data for header is missing');
    return undefined;
  }
  return [
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.header.categories[0].featured[0].imageSrc,
    },
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.header.categories[0].featured[1].imageSrc,
    },
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.header.categories[1].featured[0].imageSrc,
    },
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.header.categories[1].featured[1].imageSrc,
    },
  ];
};

export async function loader({context, request}: LoaderFunctionArgs) {
  const {storefront, customerAccount, cart, admin, env, withCache, sanity} =
    context;
  const googleGtmID = context.env.PUBLIC_GOOGLE_GTM_ID;

  // Only show discount code to non-California visitors
  const ip = getClientIPAddress(request);
  const showDiscount = false;
  let showDiscountCode = false;
  if (showDiscount) {
    showDiscountCode = await withCache(
      `${ip}`,
      storefront.CacheLong(),
      async () => {
        return notFromCali(ip, context.env.IP_GEOLOCATION_KEY);
      },
    );
  }

  // Server-side creation of the Meta _fbc cookie
  const fbclid = new URL(request.url).searchParams.get('fbclid');
  const setCookieHeaders = [];
  if (fbclid) {
    const cookies = request.headers.get('cookie');
    if (cookies && !cookies.includes('_fbc')) {
      const subdomainIndex = 1; // For xandraswimwear.com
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

  // Query CMS for the navbar
  const query = `
  {
    "navbar": *[_type == "navbar"][0] {
      categories[] {
        id,
        name,
        sections[] {
          id,
          name,
          items[] {
            name,
            "href": link.reference->store.slug.current
          }
        },
        featured[] {
          name,
          "href": link.reference->store.slug.current,
          "imageSrc": imageSrc.asset->url,
          imageAlt
        }
      },
      pages[] {
        name,
        "href": link.reference->store.slug.current
      }
    },
    "footer": *[_type == "footer"][0] {
      shop[] {
        name,
        "href": link.reference->store.slug.current
      },
      company[] {
        name,
        href
      },
      connect[] {
        name,
        href
      }
    }
  }
  `;
  const sanityContent = await sanity.loadQuery(query);
  const {navbar: header, footer} = sanityContent.data;

  const seo = seoPayload.root({shop, url: request.url});

  const sessionCookie = await context.session.commit();
  if (sessionCookie) {
    setCookieHeaders.push(sessionCookie);
  }

  return defer(
    {
      seo,
      cart: cartPromise,
      header,
      footer,
      isLoggedIn: isLoggedInPromise,
      admin,
      publicStoreDomain: context.env.PUBLIC_STORE_DOMAIN,
      checkoutRootDomain: context.env.PUBLIC_STORE_DOMAIN,
      storefrontAccessToken: context.env.PUBLIC_STOREFRONT_API_TOKEN,
      storefrontRootDomain: context.env.PUBLIC_STORE_DOMAIN,
      shopifyInboxShopId: context.env.PUBLIC_SHOPIFY_INBOX_SHOP_ID,
      shop: getShopAnalytics({
        storefront,
        publicStorefrontId: env.PUBLIC_STOREFRONT_ID,
      }),
      consent: {
        checkoutDomain: env.PUBLIC_CHECKOUT_DOMAIN,
        storefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      },
      googleGtmID,
      showDiscount: showDiscountCode && showDiscount,
      preview: context.sanity.preview?.enabled,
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
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Seo />
        <Meta />
        <Links />
      </head>
      <body suppressHydrationWarning>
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
        {data.preview ? <VisualEditing /> : null}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
        {!isStudioRoute && (<HextomQAB />)}
        <LiveReload nonce={nonce} />
        <GoogleGTM id={data.googleGtmID} />
        {!isStudioRoute && (
          <ShopifyInbox
            button={{
              color: '#ec4899',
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
        )}
      </body>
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
