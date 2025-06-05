import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {
      tagName: 'link',
      rel: 'canonical',
      href: `https://ritewipe.com/products/${data?.page.title}`,
    },
  ];
};

export async function loader({params, request, context}: LoaderFunctionArgs) {
  if (!params.handle) {
    throw new Error('Missing page handle');
  }

  const {page} = await context.storefront.query(PAGE_QUERY, {
    variables: {
      handle: params.handle,
    },
  });

  if (!page) {
    throw new Response('Not Found', {status: 404});
  }

  const seo = seoPayload.page({page, url: request.url});

  return json({page, seo});
}

export default function Page() {
  const {page} = useLoaderData<typeof loader>();

  return (
    <div className="flex flex-col gap-8 justify-center items-center mx-auto mb-8">
      <header>
        <h1 className="mt-16 text-3xl font-bold tracking-tight text-gray-900">
          {page.title}
        </h1>
      </header>
      <main
        dangerouslySetInnerHTML={{__html: page.body}}
        className="px-4 max-w-[1440px]"
      />
    </div>
  );
}

const PAGE_QUERY = `#graphql
  query Page(
    $language: LanguageCode,
    $country: CountryCode,
    $handle: String!
  )
  @inContext(language: $language, country: $country) {
    page(handle: $handle) {
      id
      title
      body
      seo {
        description
        title
      }
    }
  }
` as const;
