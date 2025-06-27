import {getSitemap} from '@shopify/hydrogen';
import type {LoaderFunctionArgs} from '@shopify/remix-oxygen';

export async function loader({
  params,
  context: {storefront, env},
}: LoaderFunctionArgs) {
  const type = params.type;
  if (!type) throw new Response('Not found', {status: 404});

  const page = params.page ? Number(params.page) : undefined;

  const sitemap = await getSitemap({
    storefront,
    type,
    page,
    params,
    locales: ['EN-US'], // Add your supported locales
    getLink: (locale, type, page) => {
      const typePath = `sitemap.${type}.xml`;
      if (page === 1) return `/${locale}/${typePath}`;
      return `/${locale}/sitemap.${type}.${page}.xml`;
    },
  });

  if (!sitemap) throw new Response('Not found', {status: 404});

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `max-age=${60 * 60 * 24}`,
    },
  });
}
