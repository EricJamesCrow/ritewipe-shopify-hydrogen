import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {
  useLoaderData,
  Link,
  type MetaFunction,
  type FetcherWithComponents,
} from '@remix-run/react';
import {
  Image,
  Money,
  VariantSelector,
  type VariantOption,
  getSelectedProductOptions,
  CartForm,
} from '@shopify/hydrogen';
import type {
  CartLineInput,
  Product,
  ProductOption,
  ProductVariant,
} from '@shopify/hydrogen/storefront-api-types';
import {getVariantUrl} from '~/lib/variants';
import {seoPayload} from '~/lib/seo.server';
import {routeHeaders} from '~/data/cache';
import invariant from 'tiny-invariant';
import clsx from 'clsx';
import {useFetcher} from '@remix-run/react';
import {useState} from 'react';

export const headers = routeHeaders;

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.product) {
    return [{title: 'Product not found'}];
  }
  return seoPayload.product({
    product: data.product,
    selectedVariant: data.selectedVariant,
    url: data.url,
  });
};

export async function loader({
  params,
  request,
  context: {storefront},
}: LoaderFunctionArgs) {
  const {handle} = params;
  invariant(handle, 'Missing product handle');

  const selectedOptions = getSelectedProductOptions(request);

  const {product} = await storefront.query(PRODUCT_QUERY, {
    variables: {handle, selectedOptions},
  });

  if (!product?.id) {
    throw new Response(null, {status: 404});
  }

  const firstVariant = product.variants.nodes[0];
  const firstVariantIsDefault = Boolean(
    firstVariant.selectedOptions.find(
      (option: VariantOption) =>
        option.name === 'Title' && option.value === 'Default Title',
    ),
  );

  if (firstVariantIsDefault) {
    product.selectedVariant = firstVariant;
  } else {
    if (!product.selectedVariant) {
      throw redirectToFirstVariant({product, request});
    }
  }

  const url = new URL(request.url);

  return defer({
    product,
    selectedVariant: product.selectedVariant,
    url: url.toString(),
  });
}

function redirectToFirstVariant({
  product,
  request,
}: {
  product: Product;
  request: Request;
}) {
  const url = new URL(request.url);
  const firstVariant = product.variants.nodes[0];

  return new Response(null, {
    status: 302,
    headers: {
      Location: getVariantUrl({
        pathname: url.pathname,
        handle: product.handle,
        selectedOptions: firstVariant.selectedOptions,
        searchParams: new URLSearchParams(url.search),
      }),
    },
  });
}

export default function Product() {
  const {product, selectedVariant} = useLoaderData<typeof loader>();

  return (
    <div className="bg-white">
      <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
          {/* Image gallery */}
          <ProductImageGallery
            product={product}
            selectedVariant={selectedVariant}
          />

          {/* Product info */}
          <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <ProductInfo product={product} selectedVariant={selectedVariant} />
          </div>
        </div>

        {/* Product description and details */}
        <div className="max-w-2xl mx-auto pt-10 lg:pt-16 lg:pb-16 lg:max-w-none">
          <div className="lg:grid lg:grid-cols-3 lg:gap-x-8">
            <ProductDescription product={product} />
          </div>
        </div>

        {/* Related products */}
        <RecommendedProducts />

        {/* Reviews section */}
        <ReviewsSection />
      </div>
    </div>
  );
}

function ProductImageGallery({
  product,
  selectedVariant,
}: {
  product: Product;
  selectedVariant: ProductVariant;
}) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const images = product.images.nodes;
  const selectedImage =
    selectedVariant?.image || images[selectedImageIndex] || images[0];

  return (
    <div className="flex flex-col-reverse">
      {/* Image selector */}
      <div className="hidden mt-6 w-full max-w-2xl mx-auto sm:block lg:max-w-none">
        <div className="grid grid-cols-4 gap-6">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setSelectedImageIndex(index)}
              className={clsx(
                'relative h-24 bg-white rounded-md flex items-center justify-center text-sm font-medium uppercase text-gray-900 cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring focus:ring-offset-4 focus:ring-indigo-500',
                selectedImageIndex === index
                  ? 'ring-2 ring-indigo-500'
                  : 'ring-1 ring-gray-200',
              )}
            >
              <span className="sr-only">{image.altText}</span>
              <span className="absolute inset-0 rounded-md overflow-hidden">
                <Image
                  data={image}
                  className="w-full h-full object-center object-cover"
                  sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, 30vw"
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main image */}
      <div className="w-full aspect-w-1 aspect-h-1">
        <Image
          data={selectedImage}
          className="w-full h-full object-center object-cover sm:rounded-lg"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
    </div>
  );
}

function ProductInfo({
  product,
  selectedVariant,
}: {
  product: Product;
  selectedVariant: ProductVariant;
}) {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">
        {product.title}
      </h1>

      {/* Reviews */}
      <div className="mt-3">
        <h3 className="sr-only">Reviews</h3>
        <div className="flex items-center">
          <div className="flex items-center">
            {[0, 1, 2, 3, 4].map((rating) => (
              <svg
                key={rating}
                className="text-yellow-400 h-5 w-5 flex-shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="sr-only">5 out of 5 stars</p>
          <a
            href="#reviews"
            className="ml-3 text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            117 reviews
          </a>
        </div>
      </div>

      {/* Price */}
      <div className="mt-4">
        <h2 className="sr-only">Product information</h2>
        <p className="text-3xl tracking-tight text-gray-900">
          <Money data={selectedVariant.price} />
        </p>
      </div>

      {/* Availability */}
      <div className="mt-6">
        <div className="flex items-center">
          <svg
            className="flex-shrink-0 w-5 h-5 text-green-500"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
          <p className="ml-2 text-sm text-gray-500">
            In stock and ready to ship
          </p>
        </div>
      </div>

      {/* Product options */}
      <div className="mt-10">
        <VariantSelector
          handle={product.handle}
          options={product.options}
          variants={product.variants}
        >
          {({option}) => <ProductOptions key={option.name} option={option} />}
        </VariantSelector>
      </div>

      {/* Add to cart */}
      <div className="mt-10">
        <AddToCartButton
          disabled={!selectedVariant?.availableForSale}
          onClick={() => {
            window.location.href = window.location.href + '#cart-aside';
          }}
          lines={
            selectedVariant
              ? [
                  {
                    merchandiseId: selectedVariant.id,
                    quantity: 1,
                  },
                ]
              : []
          }
        >
          {selectedVariant?.availableForSale ? 'Add to cart' : 'Sold out'}
        </AddToCartButton>
      </div>

      {/* Product highlights */}
      <div className="mt-10">
        <h3 className="text-sm font-medium text-gray-900">Highlights</h3>
        <div className="mt-4">
          <ul className="pl-4 list-disc text-sm space-y-2">
            <li className="text-gray-400">
              <span className="text-gray-600">Hand cut and sewn locally</span>
            </li>
            <li className="text-gray-400">
              <span className="text-gray-600">
                Dyed with our proprietary colors
              </span>
            </li>
            <li className="text-gray-400">
              <span className="text-gray-600">Pre-washed & pre-shrunk</span>
            </li>
            <li className="text-gray-400">
              <span className="text-gray-600">Ultra-soft 100% cotton</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Shipping */}
      <div className="mt-10 border-t border-gray-200 pt-10">
        <h3 className="text-sm font-medium text-gray-900">Shipping</h3>
        <p className="mt-4 text-sm text-gray-600">
          We offer free shipping on orders over $75. Orders are processed within
          1-2 business days.
        </p>
      </div>
    </>
  );
}

function ProductOptions({option}: {option: ProductOption}) {
  return (
    <div key={option.name} className="mt-10">
      <h3 className="text-sm font-medium text-gray-900">{option.name}</h3>
      <div className="mt-4">
        {option.values.map((value, optionIdx) => (
          <label
            key={value}
            className="group relative border rounded-md py-3 px-4 flex items-center justify-center text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none sm:flex-1 sm:py-6 cursor-pointer bg-white text-gray-900 shadow-sm"
          >
            <input
              type="radio"
              name={option.name}
              value={value}
              className="sr-only"
              aria-labelledby={`${option.name}-${optionIdx}-label`}
            />
            <span id={`${option.name}-${optionIdx}-label`}>{value}</span>
            <span
              className="absolute -inset-px rounded-md pointer-events-none"
              aria-hidden="true"
            />
          </label>
        ))}
      </div>
    </div>
  );
}

function AddToCartButton({
  disabled,
  onClick,
  lines,
  children,
}: {
  disabled?: boolean;
  onClick?: () => void;
  lines: CartLineInput[];
  children: React.ReactNode;
}) {
  return (
    <CartForm route="/cart" inputs={{lines}} action={CartForm.ACTIONS.LinesAdd}>
      {(fetcher: FetcherWithComponents<any>) => (
        <button
          type="submit"
          disabled={disabled ?? fetcher.state !== 'idle'}
          onClick={onClick}
          className="w-full bg-indigo-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {children}
        </button>
      )}
    </CartForm>
  );
}

function ProductDescription({product}: {product: Product}) {
  return (
    <div className="lg:col-span-2">
      <h3 className="text-lg font-medium text-gray-900">Description</h3>
      <div className="mt-4 space-y-6 text-sm text-gray-600">
        <div dangerouslySetInnerHTML={{__html: product.descriptionHtml}} />
      </div>
    </div>
  );
}

function RecommendedProducts() {
  return (
    <div className="mt-24">
      <h2 className="text-lg font-medium text-gray-900">You may also like</h2>
      <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-4 md:gap-y-0 lg:gap-x-8">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="group relative">
            <div className="w-full h-56 bg-gray-200 rounded-md overflow-hidden group-hover:opacity-75 lg:h-72 xl:h-80">
              <div className="w-full h-full object-center object-cover bg-gray-300" />
            </div>
            <h3 className="mt-4 text-sm text-gray-700">
              <a
                href="#"
                className="font-medium text-gray-900 hover:text-gray-600"
              >
                Product {item}
              </a>
            </h3>
            <p className="mt-1 text-lg font-medium text-gray-900">$99</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewsSection() {
  return (
    <div className="mt-24" id="reviews">
      <h2 className="text-lg font-medium text-gray-900">Customer Reviews</h2>
      <div className="mt-6 border-t border-gray-200 pt-10">
        <h3 className="sr-only">Recent reviews</h3>
        <div className="space-y-10">
          {[1, 2, 3].map((review) => (
            <div key={review} className="flex">
              <div className="mr-4 flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-gray-300" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-gray-900">
                  Customer {review}
                </h4>
                <div className="mt-1 flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <svg
                      key={rating}
                      className="text-yellow-400 h-5 w-5 flex-shrink-0"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  This is a sample review. Great quality product, highly
                  recommend!
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
  }
` as const;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    options {
      name
      values
    }
    selectedVariant: variantBySelectedOptions(selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    variants(first: 1) {
      nodes {
        ...ProductVariant
      }
    }
    seo {
      description
      title
    }
    images(first: 10) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
` as const;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
` as const;
