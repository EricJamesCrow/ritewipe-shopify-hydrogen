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
import Spinner, {ProductImageSpinner} from '~/components/Spinner';
import MotionWrapper from '~/components/MotionWrapper';
import {StockBadge} from './($locale).collections.$handle';

// utils
import {toTitleCase, isWithinLastCoupleWeeks, cn} from '~/lib/utils';

// lib
import {colorMap} from '~/lib/colors';

// share buttons
import {
  FacebookShareButton,
  FacebookIcon,
  PinterestShareButton,
  PinterestIcon,
  TwitterShareButton,
  XIcon,
} from 'react-share';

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

  const recommendedProducts = storefront.query(RECOMMENDED_PRODUCTS_QUERY);

  const seo = seoPayload.product({
    product,
    selectedVariant: firstVariant,
    url: request.url,
  });

  return defer({
    product,
    variants,
    recommendedProducts,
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
  recommendedProducts,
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
  const completeTheLookProductReference = metafields[1]
    ?.reference as ProductFragment;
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
          <div className="sm:px-0">
            <h1 className="text-3xl font-manrope font-bold tracking-tight text-gray-900">
              {title}
            </h1>
            <span className="text-xl text-gray-500">
              {toTitleCase(product.vendor)}
            </span>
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
                          ? 'text-pink-500'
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

            <div className="mt-3 h-6">
              <DisplayStock selectedVariant={selectedVariant} />
            </div>

            <div className="mt-4 hidden lg:flex lg:items-start lg:gap-2">
              <FacebookShareButton
                url={`https://${publicUrl}/products/${product.handle}`}
              >
                <FacebookIcon
                  size={32}
                  round
                  className="transition hover:-translate-y-0.5"
                />
              </FacebookShareButton>
              <TwitterShareButton
                url={`https://${publicUrl}/products/${product.handle}`}
                title={product.title}
              >
                <XIcon
                  size={32}
                  round
                  className="transition hover:-translate-y-0.5"
                />
              </TwitterShareButton>
              <PinterestShareButton
                // TODO: replace xandraswimwear.com with .env variable
                url={`https://${publicUrl}/products/${product.handle}`}
                media={
                  selectedVariant?.image?.url ??
                  product.images.edges[0].node.url
                }
                description={product.description}
              >
                <PinterestIcon
                  size={32}
                  round
                  className="transition hover:-translate-y-0.5"
                />
              </PinterestShareButton>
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

            {completeTheLookProductReference && (
              <Suspense
                fallback={
                  <CompleteTheLook
                    product={completeTheLookProductReference}
                    selectedVariant={
                      completeTheLookProductReference.selectedVariant
                    }
                    variants={[]}
                  />
                }
              >
                <Await
                  errorElement="There was a problem loading the reference product variants"
                  resolve={completeTheLookProductReference.variants}
                >
                  {(data) => (
                    <CompleteTheLook
                      product={completeTheLookProductReference}
                      selectedVariant={
                        completeTheLookProductReference.selectedVariant
                      }
                      variants={data.nodes || []}
                    />
                  )}
                </Await>
              </Suspense>
            )}
          </div>
        </div>
        <div className="flex flex-col mt-16 gap-8">
          <RecommendedProducts products={recommendedProducts} />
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
  const [allImagesLoaded, setAllImagesLoaded] = useState(false);
  const handleImageLoad = (index: number) => {
    if (index === images.length - 1) {
      setAllImagesLoaded(true);
    }
  };

  return (
    <>
      {/* Image gallery */}
      <Tab.Group as="div" className="flex flex-col-reverse">
        {/* Image selector */}
        <div className="mx-auto mt-6 block w-full max-w-2xl lg:max-w-none">
          <Tab.List
            // className={`grid grid-cols-4 gap-6 ${
            //   allImagesLoaded ? 'opacity-100' : 'opacity-0'
            // }`}
            className={'grid grid-cols-4 gap-6'}
          >
            {images.map((image, index) => (
              <SmallProductImage
                key={image?.id}
                image={image}
                onLoad={() => handleImageLoad(index)}
              />
            ))}
          </Tab.List>
          <div className="mt-4 mb-2 flex justify-center gap-2 lg:hidden">
            <FacebookShareButton
              url={`https://${publicUrl}/products/${product.handle}`}
            >
              <FacebookIcon size={32} round />
            </FacebookShareButton>
            <TwitterShareButton
              url={`https://${publicUrl}/products/${product.handle}`}
              title={product.title}
            >
              <XIcon size={32} round />
            </TwitterShareButton>
            <PinterestShareButton
              // TODO: replace xandraswimwear.com with .env variable
              url={`https://${publicUrl}/products/${product.handle}`}
              media={
                selectedVariant?.image?.url ?? product.images.edges[0].node.url
              }
              description={product.description}
            >
              <PinterestIcon size={32} round />
            </PinterestShareButton>
          </div>
        </div>
        <Tab.Panels>
          {/* {allImagesLoaded ? (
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
          ) : (
            <ProductImageSpinner />
          )} */}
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
              selected ? 'ring-pink-500' : 'ring-transparent',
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
              <span className="inline-flex items-center rounded-full bg-pink-100 px-2 py-1 text-xs sm:text-base font-medium text-pink-700 shadow-md">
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
              // srcSet={`
              //     ${image.url}&width=288 288w,
              //     ${image.url}&width=576 576w,
              //     ${image.url}&width=750 750w,
              //     ${image.url}&width=800 800w
              //   `}
              sizes="(min-width: px) -64px, (min-width: 750px) calc((100vw - 11.5rem) / 2), calc(100vw - 4rem)"
            />
          ) : (
            <img
              src={image.url}
              key={image?.id}
              alt={image.altText || 'Product Image'}
              width={400}
              height={600}
              onLoad={() => setLoaded(true)}
              style={{aspectRatio: '2/3'}}
              className="h-full w-full object-cover object-center"
              loading={loading}
              // srcSet={`
              //     ${image.url}&width=288 288w,
              //     ${image.url}&width=576 576w,
              //     ${image.url}&width=750 750w,
              //     ${image.url}&width=800 800w
              //   `}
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
            storeDomain="https://www.xandraswimwear.com/"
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
              colorMap[value.toLowerCase().replace(/[\s\/-]/g, '')] ||
              colorMap['Default'];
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
                    ? 'focus:ring-2 focus:ring-pink-500 focus:ring-offset-2'
                    : '',
                  isActive
                    ? 'border-transparent bg-pink-600 text-white hover:bg-pink-700'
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
                    ? 'focus:ring-2 focus:ring-pink-500 focus:ring-offset-2'
                    : '',
                  isActive
                    ? 'border-transparent bg-pink-600 text-white hover:bg-pink-700'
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
                  isActive ? 'ring-2 ring-pink-500 ring-offset-2' : '',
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
      <CartForm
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
                  `add-to-cart mt-8 h-[42px] flex w-full items-center justify-center rounded border border-transparent px-8 py-3 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 ${
                    disabled || fetcher.state === 'submitting'
                      ? 'bg-pink-400 cursor-not-allowed'
                      : 'bg-pink-600 hover:bg-pink-700'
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
      </CartForm>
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
                    `add-to-cart mt-2 h-[42px] flex w-full items-center justify-center rounded border border-transparent px-8 py-3 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 ${
                      disabled || fetcher.state === 'submitting'
                        ? 'bg-pink-400 cursor-not-allowed'
                        : 'bg-pink-700 hover:bg-pink-800'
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

function RecommendedProducts({
  products,
}: {
  products: Promise<RecommendedProductsQuery>;
}) {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl lg:max-w-[1440px]">
        <div className="flex items-center justify-between space-x-4">
          <h2 className="text-xl font-bold text-gray-900">
            Recommended Products
          </h2>
          {/* <a href="#" className="whitespace-nowrap text-sm font-medium text-pink-600 hover:text-pink-500">
            View all
            <span aria-hidden="true"> &rarr;</span>
          </a> */}
        </div>
        <Suspense fallback={<div>Loading...</div>}>
          <Await resolve={products}>
            {({products}) => (
              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
                {products.nodes.map((product) => (
                  <Link
                    key={product.id}
                    className="group relative block"
                    to={`/products/${product.handle}`}
                  >
                    <div className="aspect-h-3 aspect-w-4 overflow-hidden bg-gray-100 relative">
                      <Image
                        data={product.images.nodes[0]}
                        aspectRatio="1/1"
                        className="object-cover object-center w-full"
                        width={256.17}
                        height={256.17}
                        loading="eager"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 flex items-end p-4 opacity-0 group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        <div className="w-full rounded-md bg-pink-500 bg-opacity-75 px-4 py-2 text-center text-sm font-medium text-white backdrop-blur backdrop-filter">
                          View Product
                        </div>
                      </div>
                    </div>
                    <div className="font-manrope mt-4 flex items-center justify-between space-x-8 text-base font-semibold text-gray-900">
                      <h3>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.title}
                      </h3>
                      <div>
                        <Money data={product.priceRange.minVariantPrice} />
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">
                      {toTitleCase(product.productType)}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </Await>
        </Suspense>
        <br />
      </div>
    </div>
  );
}

function CompleteTheLook({
  product,
  variants,
  selectedVariant,
}: {
  product: ProductFragment;
  variants: Array<ProductVariantFragment>;
  selectedVariant: ProductFragment['selectedVariant'];
}) {
  const [currentVariant, setCurrentVariant] = useState(selectedVariant);
  const [loaded, setLoaded] = useState(false);
  const image = product.images.edges[0]?.node;
  // work around for the product variant not being updated
  useEffect(() => {
    setCurrentVariant(selectedVariant);
  }, [product.handle]);
  // if all variants are sold out, don't show the feature
  if (product.variants.nodes.every((variant) => !variant.availableForSale))
    return null;
  return (
    <MotionWrapper loaded={loaded}>
      <div className="mt-6 w-full">
        <span className="text-2xl font-bold tracking-tight text-gray-900">
          Complete the Look
        </span>
        <div className="mt-4 flex gap-4 w-full">
          <div className="w-full h-full sm:max-w-[200px] sm:max-h-[300px]">
            <Link to={`/products/${product.handle}`} prefetch="intent">
              <img
                key={image.id}
                src={image.url}
                alt={image.altText || `Image of ${product.title}`}
                width={150}
                height={225}
                loading="eager"
                onLoad={() => setLoaded(true)}
                className="min-w-[150px] w-full h-full object-cover object-center"
              />
            </Link>
          </div>
          <div className="flex flex-col justify-between w-full sm:w-1/2">
            <div>
              <h3 className="text-lg font-manrope font-bold text-gray-900 leading-tight">
                {product.title}
              </h3>
              <p className="text-sm text-gray-500">
                {toTitleCase(product.vendor)}
              </p>
              <CompleteTheLookProductPrice selectedVariant={currentVariant} />
            </div>
            <div>
              <VariantSelector
                handle={product.handle}
                options={product.options}
                variants={variants}
              >
                {({option}) => (
                  <CompleteTheLookProductOptions
                    key={option.name}
                    option={option}
                    variants={variants}
                    currentVariant={currentVariant}
                    setCurrentVariant={setCurrentVariant}
                  />
                )}
              </VariantSelector>
              {/* Add to Cart */}
              <AddToCartButton
                showBuyNow={false}
                className="mt-4 text-sm sm:text-base"
                disabled={!currentVariant || !currentVariant.availableForSale}
                lines={
                  currentVariant
                    ? [
                        {
                          merchandiseId: currentVariant.id,
                          quantity: 1,
                        },
                      ]
                    : []
                }
              >
                {currentVariant?.availableForSale ? 'Add to cart' : 'Sold out'}
              </AddToCartButton>
            </div>
          </div>
        </div>
      </div>
    </MotionWrapper>
  );
}

function CompleteTheLookProductPrice({
  selectedVariant,
}: {
  selectedVariant: ProductFragment['selectedVariant'];
}) {
  return (
    <div className="text-lg tracking-tight text-gray-900">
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

function CompleteTheLookProductOptions({
  option,
  variants,
  currentVariant,
  setCurrentVariant,
}: {
  option: VariantOption;
  variants: Array<ProductVariantFragment>;
  currentVariant: ProductFragment['selectedVariant'];
  setCurrentVariant: any;
  // TODO: fix any type
}) {
  const getVariantImageByTitle = (styleValue: string) => {
    const variant = variants.find((variant) => variant.title === styleValue);
    return variant?.image;
  };
  if (option.name !== 'Size') return null;
  return (
    <div key={option.name}>
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-medium text-gray-900">{option.name}</h2>
      </div>

      {/* {option.name === 'Color' && (
        <div className="mt-1 flex items-center space-x-3">
          {option.values.map(({value, isAvailable, isActive, to}) => {
            const {ringClass, bgClass} =
              colorMap[value.toLowerCase().replace(/[\s\/-]/g, '')] ||
              colorMap['Default'];
            return (
              <div
                key={option.name}
                className="flex flex-col gap-1 h-8 min-w-8"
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
                        'h-4 w-4 rounded-full border border-black border-opacity-10',
                      )}
                    />
                    <p className="text-[8px] text-center">{value}</p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )} */}

      {option.name === 'Size' && (
        <div className="mt-1 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
          {variants.map((variant) => {
            const isAvailable = variant.availableForSale;
            // TODO: id is used as a workaround, should make selectedVariant same exact object as variants
            const isActive = currentVariant?.id === variant.id;
            return (
              <button
                disabled={!isAvailable}
                onClick={() => setCurrentVariant(variant)}
                className={classNames(
                  isAvailable
                    ? 'cursor-pointer focus:outline-none'
                    : 'cursor-not-allowed opacity-25',
                  isActive
                    ? 'focus:ring-2 focus:ring-pink-500 focus:ring-offset-2'
                    : '',
                  isActive
                    ? 'border-transparent bg-pink-600 text-white hover:bg-pink-700'
                    : 'border-gray-200 bg-white text-gray-900 hover:bg-gray-50',
                  'flex items-center justify-center rounded-md border py-2 px-2 text-xs font-medium uppercase sm:flex-1',
                )}
                key={option.name + variant.selectedOptions[0].value}
              >
                {variant.selectedOptions[0].value}
              </button>
            );
          })}
        </div>
      )}

      {/* {option.name === 'Style' && (
        <div className="mt-1 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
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
                  isActive ? 'ring-2 ring-pink-500 ring-offset-2' : '',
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
      )} */}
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

const RECOMMENDED_PRODUCTS_QUERY = `#graphql
  fragment RecommendedProduct on Product {
    id
    title
    handle
    productType
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    images(first: 1) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
  }
  query RecommendedProducts ($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 4, sortKey: UPDATED_AT, reverse: true, query: "available_for_sale:true") {
      nodes {
        ...RecommendedProduct
      }
    }
  }
` as const;
