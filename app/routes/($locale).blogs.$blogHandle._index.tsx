import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {Link, useLoaderData} from '@remix-run/react';
import {Image, Pagination, getPaginationVariables} from '@shopify/hydrogen';
import type {ArticleItemFragment} from 'storefrontapi.generated';
import {seoPayload} from '~/lib/seo.server';
import {useInView} from 'react-intersection-observer';
import {useEffect} from 'react';

export const loader = async ({
  request,
  params,
  context: {storefront},
}: LoaderFunctionArgs) => {
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 9,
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

  // Extract image URLs for preloading (first 6 articles)
  const preloadImages = blog.articles.nodes
    .slice(0, 6)
    .map((article) => article.image?.url)
    .filter(Boolean);

  return json({blog, seo, preloadImages});
};

export default function Blog() {
  const {blog, preloadImages} = useLoaderData<typeof loader>();
  const {articles} = blog;
  const {ref} = useInView();

  // Preload images using JavaScript for better browser support
  useEffect(() => {
    if (preloadImages && preloadImages.length > 0) {
      preloadImages.forEach((imageUrl) => {
        const img = new window.Image();
        img.src = imageUrl;
      });
    }
  }, [preloadImages]);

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
              <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-16 mb-8 justify-items-center">
                {nodes.map((article, index) => {
                  return (
                    <ArticleItem
                      article={article}
                      key={article.id}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      priority={index < 6}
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
  priority = false,
}: {
  article: ArticleItemFragment;
  loading?: HTMLImageElement['loading'];
  priority?: boolean;
}) {
  const publishedAt = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(article.publishedAt!));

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
        <h3 className="font-montserrat font-normal">{article.title}</h3>
        <p>{article.excerpt || ''}</p>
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
    excerpt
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
