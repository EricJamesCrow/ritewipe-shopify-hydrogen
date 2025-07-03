import {defer, redirect, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {
  Link,
  Await,
  useLoaderData,
  type MetaFunction,
  type FetcherWithComponents,
} from '@remix-run/react';
import {Suspense, useEffect, useState, Fragment, useCallback} from 'react';
import {Listbox, Transition} from '@headlessui/react';
import {CheckIcon, ChevronUpDownIcon} from '@heroicons/react/20/solid';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import {AnimatePresence, motion} from 'framer-motion';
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
import {Disclosure} from '@headlessui/react';
import {MinusIcon, PlusIcon} from '@heroicons/react/24/outline';

// reviews
import {OkendoReviews, OkendoStarRating} from '@okendo/shopify-hydrogen';
import {
  OKENDO_PRODUCT_REVIEWS_FRAGMENT,
  OKENDO_PRODUCT_STAR_RATING_FRAGMENT,
} from '~/lib/fragments';

// state management
import useStore from '~/store/useStore';
import {useShallow} from 'zustand/react/shallow';

// components
import MotionWrapper from '~/components/MotionWrapper';
import Spinner from '~/components/Spinner';

// utilities
import {
  parsePromotionText,
  calculatePromotionSavings,
} from '~/utils/promotions';

// utils
import {isWithinLastCoupleWeeks, cn} from '~/lib/utils';
import {getPromotionalCartLines} from '~/utils/promotions';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const preloadLinks =
    data?.product.images.edges?.map((edge: any) => ({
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
  const {title, descriptionHtml} = product;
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
            <span className="text-xl text-ritewipe-secondary font-helvetica">
              {product.vendor}
            </span>

            {/* Star Rating */}
            <OkendoStarRating
              className="mt-2 mb-3"
              productId={product.id}
              okendoStarRatingSnippet={product.okendoStarRatingSnippet}
            />

            <div className="mt-3">
              <h2 className="sr-only">Product information</h2>
              <ProductPrice selectedVariant={selectedVariant} />
            </div>

            {/* Promotion Display */}
            {(() => {
              const promotionMetafield = product.metafields?.find(
                (m) => m?.key === 'promo_auto_discount',
              );

              if (promotionMetafield?.value && selectedVariant) {
                const promotionDetails = parsePromotionText(
                  promotionMetafield.value,
                );

                if (promotionDetails) {
                  const regularPrice = parseFloat(selectedVariant.price.amount);
                  const savings = calculatePromotionSavings(
                    regularPrice,
                    promotionDetails,
                  );

                  if (savings) {
                    return (
                      <div className="mt-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-blue-900 font-bold text-lg font-montserrat">
                              {promotionMetafield.value}
                            </p>
                            <p className="text-blue-700 text-sm mt-1 font-helvetica">
                              Only ${savings.pricePerUnit.toFixed(2)} per pouch
                              when you buy {promotionDetails.buyQuantity}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-green-600 font-semibold font-helvetica">
                              Save ${savings.totalSavings.toFixed(2)}
                            </p>
                            <p className="text-xs text-gray-600 font-helvetica">
                              on {promotionDetails.totalQuantity} pouches
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  }
                }
              }
              return null;
            })()}

            {/* Description and details */}
            <div className="mt-4">
              <h3 className="sr-only">Description</h3>

              <div
                className="space-y-6 font-helvetica text-base text-ritewipe-secondary [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:ml-2"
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
                  variants={{} as ProductVariantsQuery}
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
                    variants={data}
                  />
                )}
              </Await>
            </Suspense>
          </div>

          {/* Description Section */}
          <div className="mt-10 border-t border-gray-200 pt-10 lg:col-span-2">
            <h3 className="text-lg font-semibold font-montserrat text-ritewipe-secondary mb-4">
              Description
            </h3>
            <div className="mt-4 space-y-4 text-base font-helvetica text-ritewipe-secondary leading-relaxed">
              <p>
                RiteWipe is revolutionizing dental instrument care with a
                first-to-market CDC, AAMI/ANSI, and ADS compliant cleaning
                solution that addresses critical gaps in pre-sterilization
                practices. Developed by a team with over 200 years of collective
                dental industry experience, RiteWipe ensures compliance, safety,
                and longevity for dental handpieces by removing over 99.99% of
                blood and bacterial contaminants without harsh chemicals,
                protecting them from corrosion.
              </p>
              <p>
                Unlike traditional disinfectants that damage sensitive internal
                components, RiteWipe helps preserve device integrity, reducing
                costly repairs and improving operational efficiency. Through
                rigorous testing and validation, RiteWipe has earned the trust
                of industry leaders, providing dental professionals with peace
                of mind and a reliable path to safer, more efficient patient
                care.
              </p>
            </div>
          </div>

          {/* Why RiteWipe Section */}
          <div className="mt-10 border-t border-gray-200 pt-10 lg:col-span-2">
            <h3 className="text-lg font-semibold font-montserrat text-ritewipe-secondary mb-4">
              Why RiteWipe?
            </h3>
            <div className="mt-4">
              <p className="text-base font-helvetica text-ritewipe-secondary mb-4">
                Treat your handpieces the Rite Way and enjoy these benefits:
              </p>
              <ul
                role="list"
                className="list-disc space-y-3 pl-5 text-base font-helvetica text-ritewipe-secondary marker:text-ritewipe-primary"
              >
                <li className="pl-2 leading-relaxed">
                  <span className="font-semibold">
                    Cost Savings & Reduced Repairs:
                  </span>{' '}
                  By avoiding harsh chemicals that corrode delicate handpieces,
                  RiteWipe reduces repair frequency and costs by over 65%
                  annually*.
                </li>
                <li className="pl-2">
                  <span className="font-semibold text-gray-700">
                    Enhanced Safety:
                  </span>{' '}
                  Our wipes are over 100 times safer than disinfectants*, and
                  over 50 times safer than soap* reducing unnecessary exposure
                  to harsh chemicals for patients and staff.
                </li>
                <li className="pl-2">
                  <span className="font-semibold text-gray-700">
                    Regulatory Compliance:
                  </span>{' '}
                  RiteWipe is the ONLY regulatory compliant handpiece cleaning
                  wipe in the world.
                </li>
              </ul>
              <p className="mt-6 text-base font-helvetica text-ritewipe-secondary">
                Elevate your practice with RiteWipe—the only solution for dental
                practices who prioritize patient safety, cost efficiency, and
                doing things Rite.
              </p>
            </div>
          </div>

          {/* Key Benefits Section */}
          <div className="my-10 border-t border-gray-200 pt-10 lg:col-span-2">
            <h3 className="text-lg font-semibold font-montserrat text-ritewipe-secondary mb-4">
              Key Benefits
            </h3>
            <div className="mt-4">
              <dl className="space-y-3 lg:space-y-2">
                {productSpecifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-2 lg:grid-cols-[150px_1fr] lg:gap-x-6 text-base font-helvetica"
                  >
                    <dt className="font-semibold text-ritewipe-secondary">
                      {spec.label}
                    </dt>
                    <dd className="text-ritewipe-secondary">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        {/* Reviews */}
        <OkendoReviews
          productId={product.id}
          okendoReviewsSnippet={product.okendoReviewsSnippet}
        />
      </div>
    </div>
  );
}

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
      ) : selectedVariant?.price ? (
        <Money
          data={selectedVariant.price}
          className="text-3xl font-bold text-gray-900"
        />
      ) : null}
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
  const media =
    (product as any).media?.edges.map((edge: any) => edge.node) || [];
  const isNew = isWithinLastCoupleWeeks(product.createdAt);

  // Embla Carousel setup
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
    },
    [Autoplay({delay: 3000, stopOnInteraction: true})],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Helper function to determine if image is 16:9
  const isWideAspectRatio = (image: any) => {
    if (image?.width && image?.height) {
      const ratio = image.width / image.height;
      // Check if it's approximately 16:9 (1280:720 = 1.78:1)
      return ratio > 1.7 && ratio < 1.8;
    }
    return false;
  };

  return (
    <div className="flex flex-col-reverse">
      {/* Thumbnail carousel */}
      <div className="mx-auto mt-6 w-full max-w-2xl lg:max-w-none">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {media.map((item: any, index: number) => (
              <button
                key={item.id}
                onClick={() => scrollTo(index)}
                className={classNames(
                  'relative flex-[0_0_22%] sm:flex-[0_0_23%] h-16 sm:h-24 items-center justify-center bg-white hover:bg-gray-50 focus:outline-none transition-all',
                  selectedIndex === index
                    ? 'ring-2 ring-blue-500 ring-offset-2'
                    : '',
                )}
              >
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
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main media display */}
      <div className="relative aspect-[1/1] w-full bg-gray-50">
        {isNew && (
          <div className="absolute top-0 right-0 m-2 sm:m-4 z-10">
            <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs sm:text-base font-medium text-blue-700 shadow-md">
              New
            </span>
          </div>
        )}

        <MotionWrapper>
          <AnimatePresence mode="wait">
            {media[selectedIndex] && (
              <motion.div
                key={media[selectedIndex].id}
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration: 0.3}}
                className="h-full w-full"
              >
                {media[selectedIndex].__typename === 'MediaImage' ? (
                  isWideAspectRatio(media[selectedIndex].image) ? (
                    // For 16:9 images, center them vertically with padding
                    <div className="h-full w-full flex items-center justify-center">
                      <div className="w-full" style={{maxHeight: '56.25%'}}>
                        <Image
                          data={media[selectedIndex].image}
                          loading="eager"
                          aspectRatio="16/9"
                          className="w-full h-full object-contain"
                          sizes="(min-width: 768px) 50vw, 100vw"
                        />
                      </div>
                    </div>
                  ) : (
                    // For 1:1 images, use full container
                    <Image
                      data={media[selectedIndex].image}
                      loading="eager"
                      aspectRatio="1/1"
                      className="h-full w-full object-contain object-center"
                      sizes="(min-width: 768px) 50vw, 100vw"
                    />
                  )
                ) : media[selectedIndex].__typename === 'Video' ? (
                  <div className="aspect-[1/1] w-full">
                    <Video
                      data={media[selectedIndex]}
                      autoPlay
                      loop
                      playsInline
                      previewImageOptions={{width: 800, height: 800}}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : null}
              </motion.div>
            )}
          </AnimatePresence>
        </MotionWrapper>
      </div>
    </div>
  );
}

function ProductForm({
  product,
  selectedVariant,
  variants,
}: {
  product: ProductFragment;
  selectedVariant: ProductFragment['selectedVariant'];
  variants: ProductVariantsQuery;
}) {
  const [quantity, setQuantity] = useState(1);
  const quantityOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  return (
    <div className="mt-6 min-w-full space-y-2">
      {/* Variant Selector */}
      <VariantSelector
        handle={product.handle}
        options={product.options.filter((option) => option.values.length > 1)}
        variants={variants.product?.variants.nodes || []}
      >
        {({option}) => (
          <ProductOptions
            key={option.name}
            option={option}
            brand={product.vendor}
            variants={variants.product?.variants.nodes || []}
          />
        )}
      </VariantSelector>

      {/* Quantity Selector */}
      <div className="mt-4">
        <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
          Quantity
        </label>
        <Listbox value={quantity} onChange={setQuantity}>
          <div className="relative mt-1 max-w-[200px]">
            <Listbox.Button className="relative w-full cursor-pointer rounded-md bg-white border border-gray-300 py-2 pl-3 pr-10 text-left focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 sm:text-sm">
              <span className="block truncate">
                {quantity} {quantity === 1 ? 'pouch' : 'pouches'}
              </span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon
                  className="h-5 w-5 text-gray-400"
                  aria-hidden="true"
                />
              </span>
            </Listbox.Button>
            <Transition
              as={Fragment}
              leave="transition ease-in duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                {quantityOptions.map((option) => (
                  <Listbox.Option
                    key={option}
                    className={({active}) =>
                      classNames(
                        active ? 'bg-blue-600 text-white' : 'text-gray-900',
                        'relative cursor-pointer select-none py-2 pl-3 pr-9',
                      )
                    }
                    value={option}
                  >
                    {({selected, active}) => (
                      <>
                        <span
                          className={classNames(
                            selected ? 'font-medium' : 'font-normal',
                            'block truncate',
                          )}
                        >
                          {option} {option === 1 ? 'pouch' : 'pouches'}
                        </span>
                        {selected ? (
                          <span
                            className={classNames(
                              active ? 'text-white' : 'text-blue-600',
                              'absolute inset-y-0 right-0 flex items-center pr-3',
                            )}
                          >
                            <CheckIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                        ) : null}
                      </>
                    )}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>
      </div>

      {/* Add to Cart Button */}
      <div className="mt-4">
        <AddToCartButton
          disabled={!selectedVariant || !selectedVariant.availableForSale}
          lines={
            selectedVariant
              ? getPromotionalCartLines(selectedVariant.id, quantity)
              : []
          }
          analytics={{
            products: [
              {
                productGid: product.id,
                variantGid: selectedVariant?.id || '',
                name: product.title,
                variantName: selectedVariant?.title || '',
                brand: product.vendor,
                price: selectedVariant?.price.amount || '0',
                quantity: quantity,
              },
            ],
          }}
        >
          {selectedVariant?.availableForSale ? 'Add to cart' : 'Sold out'}
        </AddToCartButton>
      </div>

      {/* 3 + 2 Promotion */}
      <PromotionButton
        disabled={!selectedVariant || !selectedVariant.availableForSale}
        lines={
          selectedVariant
            ? [
                {
                  merchandiseId: selectedVariant.id,
                  quantity: 4,
                },
              ]
            : []
        }
      >
        {selectedVariant?.availableForSale ? 'Buy 4, Get 1 Free' : 'Sold out'}
      </PromotionButton>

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
                  `add-to-cart h-[42px] flex w-full items-center justify-center rounded border border-transparent px-8 py-3 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-ritewipe-accent-3 focus:ring-offset-2 ${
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
  ${OKENDO_PRODUCT_STAR_RATING_FRAGMENT}
  ${OKENDO_PRODUCT_REVIEWS_FRAGMENT}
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
      {namespace: "custom", key: "promo_auto_discount"}
    ]) {
      id
      key
      namespace
      value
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
    ...OkendoStarRatingSnippet
    ...OkendoReviewsSnippet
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
