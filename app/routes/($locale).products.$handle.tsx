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
import {Video} from '@shopify/hydrogen';
import type {
  CartLineInput,
  SelectedOption,
} from '@shopify/hydrogen/storefront-api-types';
import {getVariantUrl} from '~/lib/variants';
import {classNames} from '~/lib/tailwind';
import {seoPayload} from '~/lib/seo.server';
import {Disclosure, Tab} from '@headlessui/react';
import {StarIcon} from '@heroicons/react/20/solid';
import {MinusIcon, PlusIcon} from '@heroicons/react/24/outline';

// state management
import useStore from '~/store/useStore';
import {useShallow} from 'zustand/react/shallow';

// components
import {Reviews, getReviewsSummary, type Review} from '~/components/Reviews';
import MotionWrapper from '~/components/MotionWrapper';
import Spinner from '~/components/Spinner';

// utils
import {isWithinLastCoupleWeeks, cn} from '~/lib/utils';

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
    ringClass: 'ring-ritewipe-accent-3',
    bgClass: 'bg-ritewipe-accent-3',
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
  const {product, variants, publicUrl} = useLoaderData<typeof loader>();
  const {selectedVariant} = product;

  return (
    <>
      <ProductMain
        selectedVariant={selectedVariant}
        product={product}
        variants={variants}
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
  publicUrl: string;
}) {
  const {title, descriptionHtml, metafields} = product;
  const [reviews, setReviews] = useState([] as Review[]);
  const reviewsSummary = getReviewsSummary(reviews);
  const productSpecifications = [
    {label: 'Form', value: 'Ready to use pre-moistened wipe'},
    {
      label: 'Wipe Material',
      value: 'Durable, low-linting, non-abrasive fabric',
    },
    {
      label: 'Formula',
      value:
        '100% free from chlorides, alcohols and hydrogen peroxide; pH-neutral',
    },
    {label: 'Technology', value: 'Blue Dot Technology™ for enhanced scrubbing'},
    {
      label: 'Savings',
      value: 'Proven to reduce repair costs by over 65% annually',
    },
    {label: 'Safety', value: 'No harsh chemicals or stronge odors'},
    {label: 'Shelf Life', value: '3 Years'},
  ];
  const productFeatures = {
    details: [
      {
        name: 'Description',
        content: `
          <div>
            RiteWipe is revolutionizing dental instrument care with a
            first-to-market CDC, AAMI/ANSI, and ADS compliant cleaning
            solution that addresses critical gaps in pre-sterilization
            practices. Developed by a team with over 200 years of collective
            dental industry experience, RiteWipe ensures compliance, safety,
            and longevity for dental handpieces by removing over 99.99% of blood
            and bacterial contaminants without harsh chemicals, protecting
            them from corrosion.
          </div>
          <div>
          Unlike traditional disinfectants that damage sensitive internal components, RiteWipe helps preserve device integrity, reducing costly repairs and improving operational efficiency. Through rigorous testing and validation, RiteWipe has earned the trust of industry leaders, providing dental professionals with peace of mind and a reliable path to safer, more efficient patient care.
          </div>
        `,
        type: 'html',
      },
      {
        name: 'Why RiteWipe?',
        content: (
          <>
            <div className="mb-4">
              <p className="font-semibold text-base mb-3">
                Treat your handpieces the Rite Way and enjoy these benefits:
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-sm mb-2">
                  Cost Savings & Reduced Repairs
                </h4>
                <p className="text-sm text-gray-700">
                  By avoiding harsh chemicals that corrode delicate handpieces,
                  RiteWipe reduces repair frequency and costs by over 65%*.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-2">Enhanced Safety</h4>
                <p className="text-sm text-gray-700">
                  Our wipes are over 100 times safer than disinfectants*, and
                  over 50 times safer than soap* reducing unnecessary exposure
                  to harsh chemicals for patients and staff.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-2">
                  Regulatory Compliance
                </h4>
                <p className="text-sm text-gray-700">
                  RiteWipe is the ONLY regulatory compliant handpiece cleaning
                  wipe in the world.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-900">
                Elevate your practice with RiteWipe—the only solution for dental
                practices who prioritize patient safety, cost efficiency, and
                doing things Rite.
              </p>
            </div>
          </>
        ),
        type: 'react',
      },
      {
        name: 'Key Benefits',
        content: productSpecifications,
        type: 'specifications',
      },
    ],
  };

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
            <h1 className="text-3xl font-helvetica font-bold tracking-tight text-ritewipe-secondary">
              {title}
            </h1>
            <span className="text-xl text-ritewipe-secondary">
              {product.vendor}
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
                className="space-y-6 font-montserrat [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:ml-2"
                dangerouslySetInnerHTML={{__html: descriptionHtml}}
              />
            </div>

            {/* Free Shipping */}
            <div className="mt-4">
              <h3 className="sr-only">Free Shipping</h3>

              <div className="space-y-6 font-bold font-montserrat text-ritewipe-primary text-lg">
                <p>Free shipping on all orders of 3 or more!</p>
              </div>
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

          {/* Product Features */}
          <section aria-labelledby="details-heading" className="mt-12">
            <h2 id="details-heading" className="sr-only">
              Additional details
            </h2>

            <div className="divide-y divide-gray-200 border-t border-gray-200">
              {productFeatures.details.map((detail) => (
                <Disclosure key={detail.name} as="div">
                  <h3>
                    <Disclosure.Button className="group relative flex w-full items-center justify-between py-6 text-left">
                      <span className="text-xl font-medium text-gray-900 group-data-open:text-indigo-600">
                        {detail.name}
                      </span>
                      <span className="ml-6 flex items-center">
                        <PlusIcon
                          aria-hidden="true"
                          className="block size-6 text-gray-400 group-hover:text-gray-500 group-data-open:hidden"
                        />
                        <MinusIcon
                          aria-hidden="true"
                          className="hidden size-6 text-indigo-400 group-hover:text-indigo-500 group-data-open:block"
                        />
                      </span>
                    </Disclosure.Button>
                  </h3>
                  <Disclosure.Panel className="pb-6">
                    {detail.type === 'html' ? (
                      <div
                        dangerouslySetInnerHTML={{__html: detail.content}}
                        className="px-6 space-y-4 text-sm text-gray-700"
                      />
                    ) : detail.type === 'react' ? (
                      <div className="px-6">{detail.content}</div>
                    ) : (
                      <dl className="px-6 space-y-2">
                        {detail.content.map((spec) => (
                          <div
                            key={spec.label}
                            className="grid grid-cols-2 gap-x-4 text-sm"
                          >
                            <dt className="font-medium text-gray-900">
                              {spec.label}
                            </dt>
                            <dd className="text-gray-700">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </Disclosure.Panel>
                </Disclosure>
              ))}
            </div>
          </section>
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

// function DisplayStock({
//   selectedVariant,
// }: {
//   selectedVariant: ProductFragment['selectedVariant'];
// }) {
//   if (selectedVariant && selectedVariant?.product.isGiftCard)
//     return <StockBadge />;
//   return (
//     <>
//       {selectedVariant && selectedVariant.quantityAvailable ? (
//         selectedVariant.quantityAvailable > 0 ? (
//           selectedVariant.quantityAvailable < 5 ? (
//             <p className="text-red-600 font-semibold">
//               Only {selectedVariant.quantityAvailable} left in stock
//             </p>
//           ) : (
//             <StockBadge />
//           )
//         ) : (
//           <StockBadge inStock={false} />
//         )
//       ) : (
//         <StockBadge inStock={false} />
//       )}
//     </>
//   );
// }

function ProductPrice({
  selectedVariant,
}: {
  selectedVariant: ProductFragment['selectedVariant'];
}) {
  // Calculate discount percentage
  const calculateDiscountPercentage = () => {
    if (!selectedVariant?.compareAtPrice || !selectedVariant?.price) {
      return 0;
    }
    const comparePrice = parseFloat(selectedVariant.compareAtPrice.amount);
    const currentPrice = parseFloat(selectedVariant.price.amount);
    const discount = ((comparePrice - currentPrice) / comparePrice) * 100;
    return Math.round(discount);
  };

  const discountPercentage = calculateDiscountPercentage();

  return (
    <div className="flex items-baseline gap-2">
      {selectedVariant?.compareAtPrice ? (
        <>
          <Money
            data={selectedVariant.price}
            className="text-3xl font-bold text-gray-900"
          />
          <s className="text-lg text-gray-500">
            <Money data={selectedVariant.compareAtPrice} />
          </s>
          {discountPercentage > 0 && (
            <span className="text-lg text-green-600">
              Save {discountPercentage}%
            </span>
          )}
        </>
      ) : (
        <Money
          data={selectedVariant?.price}
          className="text-3xl font-bold text-gray-900"
        />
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
  const media = product.media?.edges.map((edge) => edge.node) || [];
  const isNew = isWithinLastCoupleWeeks(product.createdAt);

  return (
    <Tab.Group as="div" className="flex flex-col-reverse">
      {/* Media selector (thumbnails) */}
      <div className="mx-auto mt-6 block w-full max-w-2xl lg:max-w-none">
        <Tab.List className="grid grid-cols-4 gap-6">
          {media.map((item, index) => (
            <Tab
              key={item.id}
              className="relative flex h-16 sm:h-24 items-center justify-center bg-white hover:bg-gray-50 focus:outline-none"
            >
              {({selected}) => (
                <>
                  <span className="absolute inset-0 overflow-hidden">
                    {item.__typename === 'MediaImage' ? (
                      <img
                        src={item.image.url}
                        alt={item.image.altText || 'Product Image'}
                        className="h-full w-full object-cover object-center"
                        width={130}
                        height={96}
                      />
                    ) : item.__typename === 'Video' ? (
                      <img
                        src={item.previewImage?.url}
                        alt="Video Preview"
                        className="h-full w-full object-cover object-center"
                        width={130}
                        height={96}
                      />
                    ) : null}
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
          ))}
        </Tab.List>
      </div>

      {/* Media viewer (main display) */}
      <Tab.Panels>
        <MotionWrapper>
          {media.map((item) => (
            <Tab.Panel key={item.id}>
              <div className="relative">
                {isNew && (
                  <div className="absolute top-0 right-0 m-2 sm:m-4">
                    <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs sm:text-base font-medium text-blue-700 shadow-md">
                      New
                    </span>
                  </div>
                )}

                {item.__typename === 'MediaImage' ? (
                  <Image
                    data={item.image}
                    loading="eager"
                    aspectRatio="1/1"
                    className="h-full w-full object-contain object-center"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                ) : item.__typename === 'Video' ? (
                  <div className="aspect-[1/1] w-full">
                    <Video
                      data={item}
                      previewImageOptions={{width: 800, height: 800}}
                      sourceProps={{type: 'video/mp4'}}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : null}
              </div>
            </Tab.Panel>
          ))}
        </MotionWrapper>
      </Tab.Panels>
    </Tab.Group>
  );
}

function SmallProductImage({image}: {image: ProductVariantFragment['image']}) {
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
      {/* 3 + 2 Promotion */}
      <PromotionButton
        disabled={!selectedVariant || !selectedVariant.availableForSale}
        lines={
          selectedVariant
            ? [
                {
                  merchandiseId: selectedVariant.id,
                  quantity: 5,
                },
              ]
            : []
        }
      >
        {selectedVariant?.availableForSale ? 'Buy 3, Get 2 Free' : 'Sold out'}
      </PromotionButton>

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
      {/* {selectedVariant && selectedVariant.availableForSale && (
        <div className="h-[42px]">
          <ShopPayButton
            className="mt-2 rounded-md"
            width="full"
            variantIds={selectedVariant ? [selectedVariant.id] : []}
            storeDomain="https://shopify.ritewipe.com/"
          />
        </div>
      )} */}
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
  showBuyNow = false,
  showPromo = true,
}: {
  analytics?: unknown;
  children: React.ReactNode;
  disabled?: boolean;
  lines: CartLineInput[];
  className?: string;
  showBuyNow?: boolean;
  showPromo?: boolean;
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
                  `add-to-cart mt-2 h-[42px] flex w-full items-center justify-center rounded border border-transparent px-8 py-3 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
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

function PromotionButton({
  analytics,
  children,
  disabled,
  lines,
  className,
}: {
  analytics?: unknown;
  children: React.ReactNode;
  disabled?: boolean;
  lines: CartLineInput[];
  className?: string;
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
                  `add-to-cart mt-8 h-[42px] flex w-full items-center justify-center rounded border border-transparent px-8 py-3 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-ritewipe-accent-3 focus:ring-offset-2 ${
                    disabled || fetcher.state === 'submitting'
                      ? 'bg-ritewipe-accent-3/60 cursor-not-allowed'
                      : 'bg-ritewipe-accent-3 hover:bg-ritewipe-accent-3/80 transition-colors duration-200'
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
    media(first: 10) {
      edges {
        node {
          __typename
          ... on MediaImage {
            id
            image {
              id
              url
              altText
              width
              height
            }
          }
          ... on Video {
            id
            mediaContentType
            sources {
              mimeType
              url
            }
            previewImage {
              url
            }
          }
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
