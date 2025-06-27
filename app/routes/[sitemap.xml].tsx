import {getSitemapIndex} from '@shopify/hydrogen';
import type {LoaderFunctionArgs} from '@shopify/remix-oxygen';

export async function loader({
  request,
  context: {env},
}: LoaderFunctionArgs) {
  const sitemap = await getSitemapIndex({
    storeUrl: env.PUBLIC_STORE_DOMAIN,
    getLink: (type, page) => {
      if (page === 1) return `/sitemap.${type}.xml`;
      return `/sitemap.${type}.${page}.xml`;
    },
  });

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `max-age=${60 * 60 * 24}`,
    },
  });
}
