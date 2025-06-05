import {defer, redirect, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {
  Link,
  Await,
  useLoaderData,
  type MetaFunction,
  type FetcherWithComponents,
} from '@remix-run/react';
import {Suspense, useEffect, useState} from 'react';
import type {
  ProductFragment,
  ProductVariantsQuery,
  ProductVariantFragment,
  RecommendedProductsQuery,
} from 'storefrontapi.generated';
import {
  Image,
  Money,
  getSelectedProductOptions,
  CartForm,
  VariantSelector,
  Analytics,
  type VariantOption,
} from '@shopify/hydrogen';
import {ShopPayButton} from '@shopify/hydrogen-react';
import type {
  CartLineInput,
  SelectedOption,
} from '@shopify/hydrogen/storefront-api-types';
import {getVariantUrl} from '~/lib/variants';
import {classNames} from '~/lib/tailwind';
import {Tab} from '@headlessui/react';
import {StarIcon} from '@heroicons/react/20/solid';
import {seoPayload} from '~/lib/seo.server';

// state management
import useStore from '~/store/useStore';
import {useShallow} from 'zustand/react/shallow';

// components
import SizingChart from '~/components/SizingChart';
import {Reviews, getReviewsSummary, type Review} from '~/components/Reviews';
import MotionWrapper from '~/components/MotionWrapper';
import {StockBadge} from './($locale).collections.$handle';
import Spinner from '~/components/Spinner';

// utils
import {toTitleCase, isWithinLastCoupleWeeks, cn} from '~/lib/utils';

// RiteWipe brand colors for product options
const riteWipeColors = {
  primary: {
    ringClass: 'ring-[#0047BB]',
    bgClass: 'bg-[#0047BB]',
  },
  secondary: {
    ringClass: 'ring-[#3F4444]',
    bgClass: 'bg-[#3F4444]',
  },
  accent1: {
    ringClass: 'ring-[#001489]',
    bgClass: 'bg-[#001489]',
  },
  accent3: {
    ringClass: 'ring-[#FF3EB5]',
    bgClass: 'bg-[#FF3EB5]',
  },
  black: {
    ringClass: 'ring-[#101820]',
    bgClass: 'bg-[#101820]',
  },
  white: {
    ringClass: 'ring-[#FFFFFF]',
    bgClass: 'bg-[#FFFFFF]',
  },
  Default: {
    ringClass: 'ring-gray-300',
    bgClass: 'bg-gray-300',
  },
};

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const preloadLinks =
    data?.product.images.edges?.map((edge) => ({
      tagName: 'link',
      rel: 'preload',
      href: edge.node.url,
      as: 'image',
    })) || [];

  return preloadLinks;
};

export async function loader({params, request, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;
  const publicUrl = context.env.PUBLIC_CHECKOUT_DOMAIN;
  const selectedOptions = getSelectedProductOptions(request).filter(
    (option) =>
      // Filter out Shopify predictive search query params
      !option.name.startsWith('_sid') &&
      !option.name.startsWith('_pos') &&
      !option.name.startsWith('_psq') &&
      !option.name.startsWith('_ss') &&
      !option.name.startsWith('_v') &&
      // Filter out third party tracking params
      !option.name.startsWith('fbclid'),
  );

  if (!handle) {
    throw new Error('Expected product handle to be defined');
  }

  // await the query for the critical product data
  const {product} = await storefront.query(PRODUCT_QUERY, {
    variables: {handle, selectedOptions},
    cache: storefront.CacheNone(),
  });

  if (!product?.id) {
    throw new Response(null, {status: 404});
  }

  const variants = await storefront.query(VARIANTS_QUERY, {
    variables: {handle},
  });

  const firstVariant = product.variants.nodes[0];
  const firstVariantIsDefault = Boolean(
    firstVariant.selectedOptions.find(
      (option: SelectedOption) =>
        option.name === 'Title' && option.value === 'Default Title',
    ),
  );
  if (firstVariantIsDefault) {
    product.selectedVariant = firstVariant;
  } else {
    // if available variants, redirect to the first available variant
    const variantNodes = variants.product?.variants.nodes;
    if (variantNodes) {
      const availableVariant = variantNodes.find(
        (variant: any) => variant.availableForSale,
      );
      if (availableVariant && !product.selectedVariant) {
        throw redirectToFirstAvailableVariant({request, availableVariant});
      }
    }
  }

  const seo = seoPayload.product({
    product,
    selectedVariant: firstVariant,
    url: request.url,
  });

  return defer({
    product,
    variants,
    seo,
    publicUrl,
  });
}

function redirectToFirstAvailableVariant({
  request,
  availableVariant,
}: {
  request: Request;
  availableVariant?: ProductVariantFragment;
}) {
  const url = new URL(request.url);
  if (availableVariant) {
    return redirect(
      getVariantUrl({
        pathname: url.pathname,
        handle: availableVariant.product.handle,
        selectedOptions: availableVariant.selectedOptions,
        searchParams: new URLSearchParams(url.search),
      }),
      {
        status: 302,
      },
    );
  }
}

export default function Product() {
  const {product, variants, recommendedProducts, publicUrl} =
    useLoaderData<typeof loader>();
  const {selectedVariant} = product;

  return (
    <>
      <ProductMain
        selectedVariant={selectedVariant}
        product={product}
        variants={variants}
        recommendedProducts={recommendedProducts}
        publicUrl={publicUrl}
      />
      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              category: product.productType,
              quantity: 1,
            },
          ],
        }}
      />
    </>
  );
}

function ProductMain({
  selectedVariant,
  product,
  variants,
  publicUrl,
}: {
  product: ProductFragment;
  selectedVariant: ProductFragment['selectedVariant'];
  variants: ProductVariantsQuery;
  recommendedProducts: Promise<RecommendedProductsQuery>;
  publicUrl: string;
}) {
  const {title, descriptionHtml, metafields} = product;
  const [reviews, setReviews] = useState([] as Review[]);
  const reviewsSummary = getReviewsSummary(reviews);

  // useEffect is a workaround so that reviews are updated when the product changes
  useEffect(() => {
    setReviews(
      JSON.parse((metafields[0]?.value as string) ?? '[]') as Review[],
    );
  }, [product.handle, metafields]);
  // TODO: move any other review related code into Reviews.tsx component folder
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6 sm:py-12 lg:max-w-[1440px] lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8">
          {/* Image gallery */}
          <ProductImageGallery
            product={product}
            selectedVariant={selectedVariant}
            publicUrl={publicUrl}
          />

          {/* Product info */}
          <div className="sm:px-0 mt-6 lg:mt-0">
            <h1 className="text-3xl font-helvetica font-bold tracking-tight text-gray-900">
              {title}
            </h1>
            <span className="text-xl text-gray-500">{product.vendor}</span>
            <div className="mt-3">
              <h2 className="sr-only">Product information</h2>
              <ProductPrice selectedVariant={selectedVariant} />
            </div>

            {/* Reviews Summary */}
            <div className="mt-3">
              <h3 className="sr-only">Reviews</h3>
              <div className="flex items-center">
                <div className="flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <StarIcon
                      key={rating}
                      className={classNames(
                        reviewsSummary.average > rating
                          ? 'text-blue-500'
                          : 'text-gray-300',
                        'h-5 w-5 flex-shrink-0',
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="sr-only">
                  {reviewsSummary.average} out of 5 stars
                </p>
              </div>
            </div>

            {/* Description and details */}
            <div className="mt-4">
              <h3 className="sr-only">Description</h3>

              <div
                className="space-y-6 text-base font-montserrat text-gray-700"
                dangerouslySetInnerHTML={{__html: descriptionHtml}}
              />
            </div>

            <Suspense
              fallback={
                <ProductForm
                  product={product}
                  selectedVariant={selectedVariant}
                  variants={[]}
                />
              }
            >
              <Await
                errorElement="There was a problem loading product variants"
                resolve={variants}
              >
                {(data) => (
                  <ProductForm
                    product={product}
                    selectedVariant={selectedVariant}
                    variants={data.product?.variants.nodes || []}
                  />
                )}
              </Await>
            </Suspense>
          </div>
        </div>
        <div className="flex flex-col mt-16 gap-8">
          <Reviews
            reviews={reviewsSummary}
            productId={product.id}
            setReviews={setReviews}
          />
        </div>
      </div>
    </div>
  );
}

function DisplayStock({
  selectedVariant,
}: {
  selectedVariant: ProductFragment['selectedVariant'];
}) {
  if (selectedVariant && selectedVariant?.product.isGiftCard)
    return <StockBadge />;
  return (
    <>
      {selectedVariant && selectedVariant.quantityAvailable ? (
        selectedVariant.quantityAvailable > 0 ? (
          selectedVariant.quantityAvailable < 5 ? (
            <p className="text-red-600 font-semibold">
              Only {selectedVariant.quantityAvailable} left in stock
            </p>
          ) : (
            <StockBadge />
          )
        ) : (
          <StockBadge inStock={false} />
        )
      ) : (
        <StockBadge inStock={false} />
      )}
    </>
  );
}

function ProductPrice({
  selectedVariant,
}: {
  selectedVariant: ProductFragment['selectedVariant'];
}) {
  return (
    <div className="text-3xl tracking-tight text-gray-900">
      {selectedVariant?.compareAtPrice ? (
        <>
          <div className="flex gap-2 text-red-600">
            {selectedVariant ? <Money data={selectedVariant.price} /> : null}
            <s className="text-gray-900 opacity-50">
              <Money data={selectedVariant.compareAtPrice} />
            </s>
          </div>
        </>
      ) : (
        selectedVariant?.price && <Money data={selectedVariant?.price} />
      )}
    </div>
  );
}

function ProductImageGallery({
  product,
  selectedVariant,
  publicUrl,
}: {
  product: ProductFragment;
  selectedVariant: ProductFragment['selectedVariant'];
  publicUrl: string;
}) {
  const images: ProductVariantFragment['image'][] =
    selectedVariant?.image &&
    selectedVariant.selectedOptions[0].name === 'Color'
      ? [selectedVariant.image]
      : product.images.edges.map((edge) => {
          return {
            __typename: 'Image',
            id: edge.node.id,
            altText: edge.node.altText,
            url: edge.node.url,
            height: edge.node.height,
            width: edge.node.width,
          };
        });
  const isNew = isWithinLastCoupleWeeks(product.createdAt);

  return (
    <>
      {/* Image gallery */}
      <Tab.Group as="div" className="flex flex-col-reverse">
        {/* Image selector */}
        <div className="mx-auto mt-6 block w-full max-w-2xl lg:max-w-none">
          <Tab.List className={'grid grid-cols-4 gap-6'}>
            {images.map((image, index) => (
              <SmallProductImage
                key={image?.id}
                image={image}
                onLoad={() => handleImageLoad(index)}
              />
            ))}
          </Tab.List>
        </div>
        <Tab.Panels>
          <MotionWrapper>
            {images.map((image) => (
              <ProductImage
                key={image?.id}
                image={image}
                isNew={isNew}
                product={product}
              />
            ))}
          </MotionWrapper>
        </Tab.Panels>
      </Tab.Group>
    </>
  );
}

function SmallProductImage({
  image,
  onLoad,
}: {
  image: ProductVariantFragment['image'];
  onLoad: () => void;
}) {
  if (!image) {
    return <div className="product-image" />;
  }
  return (
    <Tab
      key={image.id}
      className="relative flex h-16 sm:h-24 cursor-pointer items-center justify-center bg-white text-sm font-medium uppercase text-gray-900 hover:bg-gray-50 focus:outline-none focus:ring-opacity-50 focus:ring-offset-4 focus:ring-0 hover:no-underline"
    >
      {({selected}) => (
        <>
          <span className="absolute inset-0 overflow-hidden">
            <img
              src={image.url}
              key={image.id}
              alt={image.altText || 'Product Image'}
              style={{aspectRatio: '1/1'}}
              width={130}
              height={96}
              onLoad={() => onLoad()}
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
          </span>
          <span
            className={classNames(
              selected ? 'ring-blue-500' : 'ring-transparent',
              'pointer-events-none absolute inset-0 ring-2 ring-offset-2',
            )}
            aria-hidden="true"
          />
        </>
      )}
    </Tab>
  );
}

function ProductImage({
  image,
  loading,
  isNew = false,
  onImageLoad,
  product,
}: {
  image: ProductVariantFragment['image'];
  loading?: 'eager' | 'lazy';
  isNew?: boolean;
  onImageLoad?: () => void;
  product: ProductFragment;
}) {
  const [loaded, setLoaded] = useState(false);
  const isSquare =
    product.productType === 'hat' ||
    product.productType === 'sunglasses' ||
    product.productType === 'Sandals';

  useEffect(() => {
    if (loaded && onImageLoad) {
      onImageLoad();
    }
  }, [loaded, onImageLoad]);

  return (
    <Tab.Panel key={image?.id ?? null}>
      {image && (
        <div className="relative">
          {isNew && (
            <div className="absolute top-0 right-0 m-2 sm:m-4">
              <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs sm:text-base font-medium text-blue-700 shadow-md">
                New
              </span>
            </div>
          )}

          {isSquare ? (
            <img
              src={image.url}
              key={image?.id}
              alt={image.altText || 'Product Image'}
              width={400}
              height={400}
              onLoad={() => setLoaded(true)}
              style={{aspectRatio: '1/1'}}
              className="h-full w-full object-cover object-center"
              loading={loading}
              sizes="(min-width: px) -64px, (min-width: 750px) calc((100vw - 11.5rem) / 2), calc(100vw - 4rem)"
            />
          ) : (
            <img
              src={image.url}
              key={image?.id}
              alt={image.altText || 'Product Image'}
              width={400}
              height={400}
              onLoad={() => setLoaded(true)}
              style={{aspectRatio: '1/1'}}
              className="h-full w-full object-contain object-center"
              loading={loading}
              sizes="(min-width: px) -64px, (min-width: 750px) calc((100vw - 11.5rem) / 2), calc(100vw - 4rem)"
            />
          )}
        </div>
      )}
    </Tab.Panel>
  );
}

function ProductForm({
  product,
  selectedVariant,
  variants,
}: {
  product: ProductFragment;
  selectedVariant: ProductFragment['selectedVariant'];
  variants: Array<ProductVariantFragment>;
}) {
  return (
    <div className="mt-6 min-w-full">
      <VariantSelector
        handle={product.handle}
        options={product.options}
        variants={variants}
      >
        {({option}) => (
          <ProductOptions
            key={option.name}
            option={option}
            brand={product.vendor}
            variants={variants}
          />
        )}
      </VariantSelector>

      {/* Add to Cart */}
      <AddToCartButton
        disabled={!selectedVariant || !selectedVariant.availableForSale}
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

      {/* Shop Pay Button */}
      {selectedVariant && selectedVariant.availableForSale && (
        <div className="h-[42px]">
          <ShopPayButton
            className="mt-2 rounded-md"
            width="full"
            variantIds={selectedVariant ? [selectedVariant.id] : []}
            storeDomain="https://ritewipe.com/"
          />
        </div>
      )}
    </div>
  );
}

function ProductOptions({
  option,
  variants,
  brand,
}: {
  option: VariantOption;
  variants: Array<ProductVariantFragment>;
  brand: string;
}) {
  const getVariantImageByTitle = (styleValue: string) => {
    const variant = variants.find((variant) => variant.title === styleValue);
    return variant?.image;
  };
  return (
    <div className="mt-8" key={option.name}>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-900">{option.name}</h2>
        {option.name === 'Size' && <SizingChart brand={brand} />}
      </div>

      {option.name === 'Color' && (
        <div className="mt-2 flex items-center space-x-3">
          {option.values.map(({value, isAvailable, isActive, to}) => {
            const {ringClass, bgClass} =
              riteWipeColors[value.toLowerCase().replace(/[\s\/-]/g, '')] ||
              riteWipeColors['Default'];
            return (
              <div
                key={option.name}
                className="flex flex-col gap-2 h-16 min-w-16"
              >
                <Link
                  onClick={(e) => {
                    if (!isAvailable) {
                      e.preventDefault();
                    }
                  }}
                  className={classNames(
                    isAvailable
                      ? 'cursor-pointer focus:outline-none'
                      : 'cursor-not-allowed opacity-5',
                    'relative -m-0.5 flex items-center justify-center rounded-full p-0.5',
                  )}
                  key={option.name + value}
                  prefetch="intent"
                  preventScrollReset
                  replace
                  to={to}
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="sr-only">{value}</span>
                    <span
                      aria-hidden="true"
                      className={classNames(
                        ringClass,
                        bgClass,
                        isActive ? 'ring-offset-1 ring-2 p-0.5' : '',
                        'h-8 w-8 rounded-full border border-black border-opacity-10',
                      )}
                    />
                    <p className="text-xs text-center">{value}</p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {option.name === 'Size' && (
        <div className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {option.values.map(({value, isAvailable, isActive, to}) => {
            return (
              <Link
                onClick={(e) => {
                  if (!isAvailable) {
                    e.preventDefault();
                  }
                }}
                className={classNames(
                  isAvailable
                    ? 'cursor-pointer focus:outline-none'
                    : 'cursor-not-allowed opacity-25',
                  isActive
                    ? 'focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                    : '',
                  isActive
                    ? 'border-transparent bg-blue-600 text-white hover:bg-blue-700'
                    : 'border-gray-200 bg-white text-gray-900 hover:bg-gray-50',
                  'flex items-center justify-center rounded-md border py-3 px-3 text-sm font-medium uppercase sm:flex-1',
                )}
                key={option.name + value}
                prefetch="intent"
                preventScrollReset
                replace
                to={to}
              >
                {value}
              </Link>
            );
          })}
        </div>
      )}

      {option.name === 'Amount' && (
        <div className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {option.values.map(({value, isAvailable, isActive, to}) => {
            return (
              <Link
                onClick={(e) => {
                  if (!isAvailable) {
                    e.preventDefault();
                  }
                }}
                className={classNames(
                  isAvailable
                    ? 'cursor-pointer focus:outline-none'
                    : 'cursor-not-allowed opacity-25',
                  isActive
                    ? 'focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                    : '',
                  isActive
                    ? 'border-transparent bg-blue-600 text-white hover:bg-blue-700'
                    : 'border-gray-200 bg-white text-gray-900 hover:bg-gray-50',
                  'flex items-center justify-center rounded-md border py-3 px-3 text-sm font-medium uppercase sm:flex-1',
                )}
                key={option.name + value}
                prefetch="intent"
                preventScrollReset
                replace
                to={to}
              >
                {value}
              </Link>
            );
          })}
        </div>
      )}

      {option.name === 'Style' && (
        <div className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {option.values.map(({value, isAvailable, isActive, to}) => {
            const variantImage = getVariantImageByTitle(value);
            return (
              <Link
                onClick={(e) => {
                  if (!isAvailable) {
                    e.preventDefault();
                  }
                }}
                className={classNames(
                  isAvailable
                    ? 'cursor-pointer focus:outline-none'
                    : 'cursor-not-allowed opacity-25',
                  isActive ? 'ring-2 ring-blue-500 ring-offset-2' : '',
                  'm-1', // Adjust margin as needed
                  'flex flex-col outline-none items-center justify-center rounded-md overflow-hidden duration-300 ease-in-out transform hover:scale-105', // Ensuring that we are using flex-col for vertical stacking
                )}
                key={`${option.name}-${value}`}
                prefetch="intent"
                preventScrollReset
                replace
                to={to}
              >
                <div
                  className={classNames(
                    'w-full',
                    'flex justify-center items-center',
                    'rounded-md overflow-hidden',
                  )}
                >
                  {variantImage ? (
                    <Image
                      src={variantImage.url}
                      alt={variantImage.altText || 'Style Image'}
                      className="object-cover"
                    />
                  ) : (
                    <div className="h-16 w-16 bg-gray-200 rounded-full flex items-center justify-center">
                      <span>{value}</span>
                    </div>
                  )}
                </div>
                <div className="mt-2 text-xs text-center">{value}</div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function AddToCartButton({
  analytics,
  children,
  disabled,
  lines,
  className,
  showBuyNow = true,
}: {
  analytics?: unknown;
  children: React.ReactNode;
  disabled?: boolean;
  lines: CartLineInput[];
  className?: string;
  showBuyNow?: boolean;
}) {
  const {setCartOpen} = useStore(
    useShallow((state) => ({
      setCartOpen: state.setCartOpen,
    })),
  );
  const [clicked, setClicked] = useState(false);
  return (
    <>
      {/* <CartForm
        route="/cart"
        inputs={{lines}}
        action={CartForm.ACTIONS.LinesAdd}
      >
        {(fetcher: FetcherWithComponents<any>) => {
          useEffect(() => {
            if (clicked && fetcher.state === 'idle') {
              setCartOpen(true);
              setClicked(false);
            }
          }, [clicked, fetcher.state]);

          return (
            <>
              <input
                name="analytics"
                type="hidden"
                value={JSON.stringify(analytics)}
              />
              <button
                type="submit"
                onClick={() => setClicked(true)}
                className={cn(
                  `add-to-cart mt-8 h-[42px] flex w-full items-center justify-center rounded border border-transparent px-8 py-3 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    disabled || fetcher.state === 'submitting'
                      ? 'bg-blue-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`,
                  className,
                )}
                disabled={disabled ?? fetcher.state === 'submitting'}
              >
                {fetcher.state === 'submitting' ? <Spinner /> : children}
              </button>
            </>
          );
        }}
      </CartForm> */}
      {showBuyNow && (
        <CartForm
          route="/cart"
          action={CartForm.ACTIONS.LinesAdd}
          inputs={{
            lines,
            redirectToCheckout: true,
          }}
        >
          {(fetcher: FetcherWithComponents<any>) => {
            return (
              <>
                <input
                  name="analytics"
                  type="hidden"
                  value={JSON.stringify(analytics)}
                />
                <button
                  className={cn(
                    `add-to-cart mt-2 h-[42px] flex w-full items-center justify-center rounded border border-transparent px-8 py-3 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                      disabled || fetcher.state === 'submitting'
                        ? 'bg-blue-400 cursor-not-allowed'
                        : 'bg-blue-700 hover:bg-blue-800'
                    }`,
                    className,
                  )}
                  disabled={disabled ?? fetcher.state === 'submitting'}
                >
                  {fetcher.state === 'submitting' ? <Spinner /> : 'Buy Now'}
                </button>
              </>
            );
          }}
        </CartForm>
      )}
    </>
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
      isGiftCard
    }
    quantityAvailable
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
    createdAt
    descriptionHtml
    description
    productType
    options {
      name
      values
    }
    metafields(identifiers: [
      {namespace: "custom", key: "reviews"},
      {namespace: "custom", key: "complete_the_look"}
      ]) {
        id
        key
        namespace
        value
        reference {
          ... on Product {
            id
            title
            vendor
            handle
            createdAt
            descriptionHtml
            description
            options {
              name
              values
            }
            images(first: 1) {
              edges {
                node {
                  id
                  altText
                  url
                  height
                  width
                }
              }
            }
            selectedVariant: variantBySelectedOptions(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
              ...ProductVariant
            }
            variants(first: 250) {
              nodes {
                ...ProductVariant
              }
            }
            seo {
              description
              title
            }
          }
        }
    }
    images(first: 4) {
      edges {
        node {
          id
          altText
          url
          height
          width
        }
      }
    }
    selectedVariant: variantBySelectedOptions(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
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

const PRODUCT_VARIANTS_FRAGMENT = `#graphql
  fragment ProductVariants on Product {
    variants(first: 250) {
      nodes {
        ...ProductVariant
      }
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
` as const;

const VARIANTS_QUERY = `#graphql
  ${PRODUCT_VARIANTS_FRAGMENT}
  query ProductVariants(
    $country: CountryCode
    $language: LanguageCode
    $handle: String!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...ProductVariants
    }
  }
` as const;
