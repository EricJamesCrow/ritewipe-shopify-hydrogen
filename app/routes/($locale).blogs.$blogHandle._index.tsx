import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {Link, useLoaderData} from '@remix-run/react';
import {Image, Pagination, getPaginationVariables} from '@shopify/hydrogen';
import type {ArticleItemFragment} from 'storefrontapi.generated';
import {seoPayload} from '~/lib/seo.server';
import {useInView} from 'react-intersection-observer';

export const loader = async ({
  request,
  params,
  context: {storefront},
}: LoaderFunctionArgs) => {
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 6,
  });

  if (!params.blogHandle) {
    throw new Response(`blog not found`, {status: 404});
  }

  const {blog} = await storefront.query(BLOGS_QUERY, {
    variables: {
      blogHandle: params.blogHandle,
      ...paginationVariables,
    },
  });

  if (!blog?.articles) {
    throw new Response('Not found', {status: 404});
  }

  const seo = seoPayload.blog({blog, url: request.url});

  return json({blog, seo});
};

export default function Blog() {
  const {blog} = useLoaderData<typeof loader>();
  const {articles} = blog;
  const {ref} = useInView();

  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="mx-auto text-center">
          <h2 className="text-4xl font-light font-montserrat text-ritewipe-primary">
            Featuring the latest news and events from RiteWipe
          </h2>
        </div>
        <Pagination connection={articles}>
          {({nodes, NextLink}) => (
            <>
              <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-16 mb-8">
                {nodes.map((article, index) => {
                  return (
                    <ArticleItem
                      article={article}
                      key={article.id}
                      loading={index < 2 ? 'eager' : 'lazy'}
                    />
                  );
                })}
              </div>
              <div className="min-w-0 text-center mt-12">
                <NextLink
                  className="inline-flex h-10 items-center rounded-md border border-gray-300 bg-white px-4 hover:bg-gray-100 focus:border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-opacity-25 focus:ring-offset-1 focus:ring-offset-gray-600"
                  ref={ref}
                >
                  Load more
                </NextLink>
              </div>
            </>
          )}
        </Pagination>
      </div>
    </div>
  );
}

function ArticleItem({
  article,
  loading,
}: {
  article: ArticleItemFragment;
  loading?: HTMLImageElement['loading'];
}) {
  const publishedAt = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(article.publishedAt!));

  // Extract excerpt from contentHtml
  const getExcerpt = (html: string, length: number = 150) => {
    const text = html.replace(/<[^>]+>/g, '');
    return text.length > length ? text.substring(0, length) + '...' : text;
  };

  return (
    <Link
      to={`/blogs/${article.blog.handle}/${article.handle}`}
      className="blog-card"
    >
      {article.image && (
        <Image
          alt={article.image.altText || article.title}
          aspectRatio="3/2"
          data={article.image}
          loading={loading}
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      )}
      <div style={{padding: '10px 20px'}}>
        <h3 className="font-light font-montserrat">{article.title}</h3>
        <p>{getExcerpt(article.contentHtml)}</p>
        <div className="date">{publishedAt}</div>
      </div>
    </Link>
  );
}

// NOTE: https://shopify.dev/docs/api/storefront/latest/objects/blog
const BLOGS_QUERY = `#graphql
  query Blog(
    $language: LanguageCode
    $blogHandle: String!
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(language: $language) {
    blog(handle: $blogHandle) {
      title
      seo {
        title
        description
      }
      articles(
        first: $first,
        last: $last,
        before: $startCursor,
        after: $endCursor,
        sortKey: PUBLISHED_AT,
        reverse: true
      ) {
        nodes {
          ...ArticleItem
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          hasNextPage
          endCursor
          startCursor
        }

      }
    }
  }
  fragment ArticleItem on Article {
    author: authorV2 {
      name
    }
    contentHtml
    handle
    id
    image {
      id
      altText
      url
      width
      height
    }
    publishedAt
    title
    blog {
      handle
    }
  }
` as const;
