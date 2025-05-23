import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData} from '@remix-run/react';
import {getPaginationVariables, Analytics} from '@shopify/hydrogen';
import {useSearchParams} from 'react-router-dom';
import {useState} from 'react';
import {seoPayload} from '~/lib/seo.server';

import {SearchForm, SearchResults, NoSearchResults} from '~/components/Search';
import Filters, {type Filter} from '~/components/Filters';

// helpers
import {createFilterObject} from '~/lib/filters';

// sort by variables and components
const sortKeyMap: {[key: string]: {sortKey: any; reverse: boolean}} = {
  relevance: {sortKey: 'RELEVANCE', reverse: false},
  'price-ascending': {sortKey: 'PRICE', reverse: false},
  'price-descending': {sortKey: 'PRICE', reverse: true},
};

export async function loader({request, context}: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);
  const variables = getPaginationVariables(request, {pageBy: 24});
  const searchTerm = String(searchParams.get('q') || '');
  const sortParam = url.searchParams.get('sort_by') || 'relevance';
  const {sortKey, reverse} = sortKeyMap[sortParam.toLowerCase()];
  // need to have filters created dynamically based on the url parameters
  const filters = Array.from(url.searchParams.entries()).reduce(
    (acc, [key, value]) => {
      if (key.startsWith('filter.')) {
        const filterKey = key; // No change needed on the key if you want to retain it later
        acc.push([filterKey, value]);
      }
      return acc;
    },
    [] as [string, string][],
  );

  const transformedFilters = filters
    .map(([filterKey, filterValue]) => {
      return createFilterObject(filterKey, filterValue);
    })
    .filter(Boolean);

  if (!searchTerm) {
    return {
      searchResults: {results: null, totalResults: 0},
      searchTerm,
    };
  }

  const {errors, ...data} = await context.storefront.query(SEARCH_QUERY, {
    variables: {
      query: searchTerm,
      ...variables,
      sortKey,
      reverse,
      filters: transformedFilters,
    },
  });

  if (!data) {
    throw new Error('No search data returned from Shopify API');
  }

  const totalResults = Object.values(data).reduce((total, value) => {
    return total + value.nodes.length;
  }, 0);

  const searchResults = {
    results: data,
    totalResults,
  };

  const seo = seoPayload.collection({
    url: request.url,
    collection: {
      id: 'search',
      title: 'Search',
      handle: 'search',
      descriptionHtml: 'Search results',
      description: 'Search results',
      seo: {
        title: 'Search',
        description: `Showing ${data.products.nodes.length} search results for "${searchTerm}"`,
      },
      metafields: [],
      products: data.products,
      updatedAt: new Date().toISOString(),
    },
  });

  return defer({searchTerm, searchResults, seo});
}

export default function SearchPage() {
  const {searchTerm, searchResults} = useLoaderData<typeof loader>();
  const [searchParams, setSearchParams] = useSearchParams();
  const newSearchParams = new URLSearchParams(searchParams);
  const [showGridView, setShowGridView] = useState(true);

  const filters = searchResults.results?.products.productFilters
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
        values: filter.values.map((value) => {
          return {
            count: value.count,
            id: value.id,
            label: value.label,
            selected:
              filter.id === 'filter.v.availability'
                ? currentFilterValues.includes(
                    value.id.split('.').pop() as string,
                  )
                : currentFilterValues.includes(value.label as string),
          };
        }),
        selectedCount: currentFilterValues.length,
      };
    });
  return (
    <div>
      <div className="flex flex-col gap-6 items-center justify-center py-16">
        <h1 className="text-4xl font-bold text-gray-900">
          {searchTerm ? 'Search results' : 'Search'}
        </h1>
        <SearchForm searchTerm={searchTerm} />
      </div>
      {filters && (
        <Filters
          filters={filters as Filter[]}
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          newSearchParams={newSearchParams}
          showGridView={showGridView}
          setShowGridView={setShowGridView}
          isCollection={false}
        />
      )}
      {!searchTerm ? null : !searchResults.totalResults ? (
        <NoSearchResults />
      ) : (
        <SearchResults results={searchResults.results} />
      )}
      <Analytics.SearchView data={{searchTerm, searchResults}} />
    </div>
  );
}

const SEARCH_QUERY = `#graphql
  fragment MoneyProductItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment SearchProduct on Product {
    __typename
    description
    createdAt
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
    handle
    id
    publishedAt
    title
    trackingParameters
    vendor
    options(first: 10) {
      name
      values
    }
    totalInventory
    variants(first: 10) {
      nodes {
        id
        image {
          url
          altText
          width
          height
        }
        availableForSale
        price {
          amount
          currencyCode
        }
        compareAtPrice {
          amount
          currencyCode
        }
        selectedOptions {
          name
          value
        }
        product {
          handle
          title
        }
      }
    }
  }
  fragment SearchPage on Page {
     __typename
     handle
    id
    title
    trackingParameters
  }
  fragment SearchArticle on Article {
    __typename
    handle
    id
    title
    trackingParameters
  }
  query search(
    $country: CountryCode
    $endCursor: String
    $first: Int
    $language: LanguageCode
    $last: Int
    $query: String!
    $startCursor: String
    $filters: [ProductFilter!]
    $sortKey: SearchSortKeys
    $reverse: Boolean
  ) @inContext(country: $country, language: $language) {
    products: search(
      productFilters: $filters,
      query: $query,
      unavailableProducts: HIDE,
      types: [PRODUCT],
      first: $first,
      reverse: $reverse,
      sortKey: $sortKey,
      last: $last,
      before: $startCursor,
      after: $endCursor
    ) {
      nodes {
        ...on Product {
          ...SearchProduct
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      productFilters {
        id
        label
        values {
            count
            id
            label
        }
    }
    }
    pages: search(
      query: $query,
      types: [PAGE],
      first: 10
    ) {
      nodes {
        ...on Page {
          ...SearchPage
        }
      }
    }
    articles: search(
      query: $query,
      types: [ARTICLE],
      first: 10
    ) {
      nodes {
        ...on Article {
          ...SearchArticle
        }
      }
    }
  }
` as const;
