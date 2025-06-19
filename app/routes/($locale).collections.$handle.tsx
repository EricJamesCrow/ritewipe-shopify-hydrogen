import {json, redirect, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {OKENDO_PRODUCT_STAR_RATING_FRAGMENT} from '~/lib/fragments';
import {
  useLoaderData,
  Link,
  useNavigate,
  type MetaFunction,
} from '@remix-run/react';
import {
  Pagination,
  getPaginationVariables,
  Money,
  Analytics,
} from '@shopify/hydrogen';
import type {ProductItemFragment} from 'storefrontapi.generated';
import {useSimpleVariantUrl} from '~/lib/variants';
import {useState, useEffect} from 'react';
import {useInView} from 'react-intersection-observer';
import {useSearchParams} from 'react-router-dom';
import {motion} from 'framer-motion';
import {seoPayload} from '~/lib/seo.server';

// components
import Filters from '~/components/Filters';

// helpers
import {createFilterObject} from '~/lib/filters';
import {isWithinLastCoupleWeeks} from '~/lib/utils';

import Spinner from '~/components/Spinner';

// sort by variables and components
const sortKeyMap: {[key: string]: {sortKey: any; sortReverse: boolean}} = {
  manual: {sortKey: 'MANUAL', sortReverse: false},
  'best-selling': {sortKey: 'BEST_SELLING', sortReverse: false},
  'title-ascending': {sortKey: 'TITLE', sortReverse: false},
  'title-descending': {sortKey: 'TITLE', sortReverse: true},
  'price-ascending': {sortKey: 'PRICE', sortReverse: false},
  'price-descending': {sortKey: 'PRICE', sortReverse: true},
  'created-ascending': {sortKey: 'CREATED', sortReverse: false},
  'created-descending': {sortKey: 'CREATED', sortReverse: true},
};

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const preloadLinks =
    data?.collection.products.nodes
      .slice(0, 4)
      .filter((product) => product.featuredImage)
      .map((product) => ({
        tagName: 'link',
        rel: 'preload',
        as: 'image',
        href: product.featuredImage?.url,
      })) || [];

  return preloadLinks;
};

export async function loader({request, params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 24,
  });

  if (!handle) {
    return redirect('/collections');
  }

  const url = new URL(request.url);
  const sortParam = url.searchParams.get('sort_by');

  if (sortParam) {
    const {sortKey, sortReverse} = sortKeyMap[sortParam.toLowerCase()];

    var {collection} = await storefront.query(COLLECTION_QUERY, {
      variables: {
        ...paginationVariables,
        handle,
        sortKey,
        sortReverse,
        // filters: transformedFilters,
      },
    });
  } else {
    var {collection} = await storefront.query(COLLECTION_QUERY, {
      variables: {
        ...paginationVariables,
        handle,
        // filters: transformedFilters,
      },
    });
  }

  if (!collection) {
    throw new Response(`Collection ${handle} not found`, {
      status: 404,
    });
  }

  const seo = seoPayload.collection({collection, url: request.url});

  return json({
    collection,
    seo,
  });
}

export default function Collection() {
  const {collection} = useLoaderData<typeof loader>();
  const [searchParams, setSearchParams] = useSearchParams();
  const newSearchParams = new URLSearchParams(searchParams);
  const {ref, inView} = useInView();
  const [showGridView, setShowGridView] = useState(true);

  const filters = collection.products.filters
    .filter(
      (filter) =>
        filter.id !== 'filter.v.price' &&
        !filter.id.startsWith('filter.p.m.') &&
        filter.id !== 'filter.v.availability',
    )
    .map((filter) => {
      const currentFilterValues = newSearchParams.getAll(filter.id);
      return {
        id: filter.id,
        label: filter.label,
        values: filter.values.map((value) => ({
          id: value.id,
          label: value.label,
          count: value.count,
          selected:
            filter.id === 'filter.v.availability'
              ? currentFilterValues.includes(
                  value.id.split('.').pop() as string,
                )
              : currentFilterValues.includes(value.label as string),
        })),
        selectedCount: currentFilterValues.length,
      };
    });

  return (
    <main className="pb-24">
      <div className="px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
          {collection.title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-gray-500">
          {collection.description}
        </p>
      </div>

      <Filters
        filters={filters}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        newSearchParams={newSearchParams}
        showGridView={showGridView}
        setShowGridView={setShowGridView}
      />
      <Pagination connection={collection.products}>
        {({nodes, NextLink, hasNextPage, nextPageUrl, state}) => (
          <>
            <ProductsCardGrid
              products={nodes}
              gridView={showGridView}
              inView={inView}
              hasNextPage={hasNextPage}
              nextPageUrl={nextPageUrl}
              state={state}
            />
            <div className="min-w-0 flex items-center justify-center mt-24">
              <NextLink className="items-center cursor-default" ref={ref}>
                <Spinner />
              </NextLink>
            </div>
          </>
        )}
      </Pagination>
      <Analytics.CollectionView
        data={{
          collection: {
            id: collection.id,
            handle: collection.handle,
          },
        }}
      />
    </main>
  );
}

export function ProductsCardGrid({
  products,
  gridView = true,
  searchResults = false,
  inView,
  hasNextPage,
  nextPageUrl,
  state,
}: {
  products: ProductItemFragment[];
  gridView?: boolean;
  searchResults?: boolean;
  inView: boolean;
  hasNextPage: boolean;
  nextPageUrl: string;
  state: any;
}) {
  const columns = gridView ? 4 : 2;

  const itemVariants = {
    hidden: {opacity: 0, y: 25},
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  const navigate = useNavigate();

  useEffect(() => {
    if (inView && hasNextPage) {
      navigate(nextPageUrl, {
        replace: true,
        preventScrollReset: true,
        state,
      });
    }
  }, [inView, navigate, state, nextPageUrl, hasNextPage]);
  const availableProducts = !searchResults
    ? products.filter((product) => product.availableForSale)
    : products;

  return (
    <div className="bg-white">
      <div className="flex flex-wrap w-full bg-white z-[15] px-[1%]">
        <h2 className="sr-only">Products</h2>

        <div
          className={`mt-4 grid ${
            gridView ? 'grid-cols-2 gap-x-2' : 'grid-cols-1'
          } sm:grid-cols-2 gap-1 lg:gap-3 lg:grid-cols-3 xl:grid-cols-4 transition-all`}
        >
          {availableProducts.map((product, index) => {
            if (!product.featuredImage) return null;
            return (
              <motion.div
                key={product.id}
                custom={index % columns}
                initial="hidden"
                whileInView="visible"
                viewport={{once: true}}
                variants={itemVariants}
              >
                <ProductCardItem
                  product={product}
                  loading={index < 4 ? 'eager' : undefined}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ProductCardItem({
  product,
  loading,
}: {
  product: ProductItemFragment;
  loading?: 'eager' | 'lazy';
}) {
  // const variant = product.variants.nodes[0];
  // const variantUrl = useVariantUrl(product.handle, variant.selectedOptions);
  const variantUrl = useSimpleVariantUrl(product.handle);
  const options = product.options;

  // Find the lowest priced variant that is in stock
  const availableVariants = product.variants.nodes.filter(
    (variant) => variant.availableForSale,
  );
  const lowestPricedVariant = availableVariants.reduce((lowest, variant) => {
    if (!lowest || variant.price.amount < lowest.price.amount) {
      return variant;
    }
    return lowest;
  }, null as any | null);
  // TODO: change this from any to an actual type

  const isNew = isWithinLastCoupleWeeks(product.createdAt);
  return (
    <div className="font-sans group relative flex flex-col overflow-hidden border border-gray-200 bg-white h-full">
      <div className="relative aspect-h-4 aspect-w-3 bg-gray-200 sm:aspect-none">
        {isNew && (
          <div className="absolute top-0 right-0 m-2">
            <span className="inline-flex items-center rounded-full bg-pink-100 px-2 py-1 text-xs font-medium text-pink-700 shadow-sm">
              New
            </span>
          </div>
        )}
        {product.featuredImage ? (
          <img
            alt={product.featuredImage.altText || product.title}
            src={product.featuredImage.url}
            loading={loading}
            style={{aspectRatio: '2/3'}}
            width={200}
            height={300}
            className="h-full w-full object-cover object-center rounded-none"
            sizes="(max-width: 767px) 50vw, (min-width: 768px) and (max-width: 1023px) 50vw, (min-width: 1024px) 33vw"
          />
        ) : (
          <div className="h-full w-full bg-gray-200" />
        )}
      </div>
      <div className="flex flex-1 flex-col space-y-2 p-4">
        <h3 className="text-sm font-helvetica font-semibold text-gray-900">
          <Link
            to={variantUrl}
            prefetch="intent"
            className="group-hover:underline"
          >
            <span aria-hidden="true" className="absolute inset-0" />
            {product.title}
          </Link>
        </h3>
        {/* <p className="text-sm text-gray-500 line-clamp-2">
          {product.description}
        </p> */}
        <div className="flex flex-1 flex-col justify-end">
          {options
            .filter(
              (option) => option.name === 'Size' || option.name === 'Color',
            )
            .map((option) => (
              <p key={option.name} className="text-sm italic text-gray-500">
                {option.values.length} {option.name}
                {option.values.length > 1 && 's'}
              </p>
            ))}
          <div className="text-base font-medium text-gray-900">
            {lowestPricedVariant?.compareAtPrice ? (
              <>
                <div className="flex gap-2 text-red-600">
                  {lowestPricedVariant ? (
                    <Money data={lowestPricedVariant.price} />
                  ) : null}
                  <s className="text-gray-900 opacity-50">
                    <Money data={lowestPricedVariant.compareAtPrice} />
                  </s>
                </div>
              </>
            ) : (
              lowestPricedVariant?.price && (
                <Money data={lowestPricedVariant?.price} />
              )
            )}
          </div>
        </div>
        <div>
          {/* TODO: clean this up */}
          {product.totalInventory ? (
            product.totalInventory < 10 && product.totalInventory > 0 ? (
              <p className="text-red-600 text-sm font-semibold">
                Only {product.totalInventory} left in stock
              </p>
            ) : product.totalInventory > 0 || product.isGiftCard ? (
              <StockBadge />
            ) : (
              <StockBadge inStock={false} />
            )
          ) : (
            <StockBadge inStock={false} />
          )}
        </div>
      </div>
    </div>
  );
}

export function StockBadge({inStock = true}: {inStock?: boolean}) {
  if (inStock) {
    return (
      <span className="inline-flex items-center gap-x-1.5 rounded-full bg-green-100 px-1.5 py-0.5 text-xs font-medium text-green-700">
        <svg
          className="h-1.5 w-1.5 fill-green-500"
          viewBox="0 0 6 6"
          aria-hidden="true"
        >
          <circle cx={3} cy={3} r={3} />
        </svg>
        In Stock
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-x-1.5 rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-700">
      <svg
        className="h-1.5 w-1.5 fill-red-500"
        viewBox="0 0 6 6"
        aria-hidden="true"
      >
        <circle cx={3} cy={3} r={3} />
      </svg>
      Out of Stock
    </span>
  );
}

const PRODUCT_ITEM_FRAGMENT = `#graphql
  fragment MoneyProductItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment ProductItem on Product {
    id
    handle
    title
    description
    createdAt
    availableForSale
    isGiftCard
    featuredImage {
      id
      altText
      url
      width
      height
    }
    priceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
      maxVariantPrice {
        ...MoneyProductItem
      }
    }
    ...OkendoStarRatingSnippet
    options(first: 10) {
      name
      values
    }
    totalInventory
    variants(first: 10) {
      nodes {
        availableForSale
        compareAtPrice {
          amount
          currencyCode
        }
        price {
          amount
          currencyCode
        }
        quantityAvailable
        selectedOptions {
          name
          value
        }
      }
    }
  }
` as const;

// NOTE: https://shopify.dev/docs/api/storefront/2022-04/objects/collection
const COLLECTION_QUERY = `#graphql
  ${PRODUCT_ITEM_FRAGMENT}
  query Collection(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
    $sortKey: ProductCollectionSortKeys
    $sortReverse: Boolean
    $filters: [ProductFilter!]
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      seo {
        title
        description
      }
      products(
        filters: $filters,
        first: $first,
        last: $last,
        before: $startCursor,
        after: $endCursor,
        sortKey: $sortKey,
        reverse: $sortReverse,
      ) {
        nodes {
          ...ProductItem
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          endCursor
          startCursor
        }
        filters {
          id
          label
          values {
            id
            label
            count
          }
        }
      }
    }
  }
` as const;
