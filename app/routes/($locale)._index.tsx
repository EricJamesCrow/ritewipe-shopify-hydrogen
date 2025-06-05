import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, Link, type MetaFunction} from '@remix-run/react';
import {fetchInstaFeed, InstaFeed} from '~/components/Instagram';
import {seoPayload} from '~/lib/seo.server';
import {motion} from 'framer-motion';
import {type Store} from '~/lib/store';
import {HoverEffect} from '~/components/ui/card-hover-effect';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.sanityContent) {
    return undefined;
  }

  const preloadImages = [
    ...data.sanityContent.data.home.hero.media.map(
      (media: any) => media.asset.url,
    ),
    ...data.sanityContent.data.home.categories.map(
      (category: any) => category.image.asset.url,
    ),
  ].filter((url) => url && !url.endsWith('.mp4'));

  const prefetchImages = [
    ...data.sanityContent.data.home.featuredCollection1.media.map(
      (media: any) => media.asset.url,
    ),
    ...data.sanityContent.data.home.collections
      .map((collection: any) =>
        collection.media.map((media: any) => media.asset.url),
      )
      .flat(),
    ...data.sanityContent.data.home.featuredCollection2.media.map(
      (media: any) => media.asset.url,
    ),
    ...data.sanityContent.data.stores.storeLocation.map(
      (store: any) => store.image,
    ),
  ].filter((url) => url && !url.endsWith('.mp4'));

  const preloadLinks = preloadImages.map((url) => ({
    tagName: 'link',
    rel: 'preload',
    as: 'image',
    href: url,
  }));

  const prefetchLinks = prefetchImages.map((url) => ({
    tagName: 'link',
    rel: 'prefetch',
    as: 'image',
    href: url,
  }));

  return [...preloadLinks, ...prefetchLinks];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const query = `
    {
      "home": *[_type == "home"][0]{
        title,
        hero {
          title,
          description,
          link {
            reference -> {
              store {
                slug {
                  current
                }
              }
            }
          },
          media[] {
            ...,
            asset ->,
            alt
          },
          mobileImage {
            asset -> {
              url
            },
            alt
          },
        },
        categories[] {
          title,
          image {
            asset -> {
              url
            },
          },
          link {
            reference -> {
              store {
                slug {
                  current
                }
              }
            }
          }
        },
        featuredCollection1 {
          title,
          description,
          link {
            reference -> {
              store {
                slug {
                  current
                }
              }
            }
          },
          media[] {
            ...,
            asset ->
          }
        },
        collections[] {
          title,
          description,
          link {
            reference -> {
              store {
                slug {
                  current
                }
              }
            }
          },
          media[] {
            ...,
            asset ->
          }
        },
        featuredCollection2 {
          title,
          description,
          link {
            reference -> {
              store {
                slug {
                  current
                }
              }
            }
          },
          media[] {
            ...,
            asset ->
          }
        }
      },
      "stores": *[_type == "store"][0]{
        _id,
        storeLocation[]{
          name,
          address,
          mapLink,
          hours,
          phone,
          "image": image.asset->url
        }
      }
    }
  `;
  const params = {id: 'home'};
  const sanityContent = await sanity.loadQuery(query, params);

  const {INSTAGRAM_ACCESS_TOKEN: access_token, INSTAGRAM_USER_ID: id} = env;

  const instaPosts = await withCache(
    'insta-feed',
    storefront.CacheLong(),
    async () => {
      return fetchInstaFeed(id, access_token);
    },
  );

  const seo = seoPayload.home();

  return defer({instaPosts, seo, sanityContent});
}

export default function Homepage() {
  const {instaPosts, sanityContent} = useLoaderData<typeof loader>();
  const stores = sanityContent.data.stores.storeLocation as Store[];
  const hero = sanityContent.data.home.hero;
  const categories = sanityContent.data.home.categories;
  const featuredCollection1 = sanityContent.data.home.featuredCollection1;
  const collections = sanityContent.data.home.collections;
  const featuredCollection2 = sanityContent.data.home.featuredCollection2;
  const heroMedia = hero.media?.[0];
  const isImage = heroMedia?._type === 'image';
  const isVideo = heroMedia?._type === 'file';

  return (
    <div className="bg-white">
      <Hero
        videoSrc={isVideo ? heroMedia?.asset?.url : undefined}
        imageSrc={
          'https://ritewipe.com/wp-content/uploads/2024/10/RiteWipe-Pouch-Hand-desktop-sleeved.webp'
        }
        imageAlt={isImage ? heroMedia?.alt : undefined}
        mobileImageSrc={
          'https://ritewipe.com/wp-content/uploads/2024/10/Mobile-Mockup-2-sleeved.webp'
        }
        mobileImageAlt={isImage ? hero.mobileImage?.alt : undefined}
        brandName={hero.title}
        description={hero.description}
        collectionLink={`/collections/${hero.link.reference.store.slug.current}?sort_by=created-descending`}
      />
      <main>
        <Categories items={categories} />

        <FeaturedCollection
          title={featuredCollection1.title}
          description={featuredCollection1.description}
          href={`/collections/${featuredCollection1.link.reference.store.slug.current}`}
          videoSrc={
            featuredCollection1.media[0]._type === 'file'
              ? featuredCollection1.media[0].asset.url
              : undefined
          }
          imageSrc={
            featuredCollection1.media[0]._type === 'image'
              ? featuredCollection1.media[0].asset.url
              : undefined
          }
        />

        <Collections items={collections} />

        <FeaturedCollection
          title={featuredCollection2.title}
          description={featuredCollection2.description}
          href={`/collections/${featuredCollection2.link.reference.store.slug.current}`}
          videoSrc={
            featuredCollection2.media[0]._type === 'file'
              ? featuredCollection2.media[0].asset.url
              : undefined
          }
          imageSrc={
            featuredCollection2.media[0]._type === 'image'
              ? featuredCollection2.media[0].asset.url
              : undefined
          }
        />

        <StoreLocations stores={stores} />

        <InstaFeed posts={instaPosts} />
      </main>
    </div>
  );
}

interface HeroProps {
  videoSrc?: string;
  imageSrc?: string;
  imageAlt?: string;
  mobileImageSrc?: string;
  mobileImageAlt?: string;
  brandName: string;
  description: string;
  collectionLink: string;
}

function Hero({
  videoSrc,
  imageSrc,
  imageAlt,
  mobileImageSrc,
  mobileImageAlt,
  brandName,
  description,
  collectionLink,
}: HeroProps) {
  const sanitizeAltText = (text: string) => {
    return text.replace(/[\u200B-\u200D\uFEFF]/g, ''); // Remove zero-width characters
  };
  return (
    <div className="relative h-screen">
      {videoSrc ? (
        <video
          autoPlay
          loop
          muted
          onContextMenu={(e) => e.preventDefault()}
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          src={videoSrc}
          width={320}
          height={240}
        />
      ) : (
        <>
          <picture className="hidden lg:block">
            <source srcSet={imageSrc} media="(min-width: 769px)" />
            <img
              alt={imageAlt ? sanitizeAltText(imageAlt) : 'Product Image'}
              className="absolute inset-0 w-full h-full object-cover"
              src={imageSrc}
              loading="eager"
            />
          </picture>
          <picture className="lg:hidden">
            <source srcSet={mobileImageSrc} media="(max-width: 768px)" />
            <img
              alt={
                mobileImageAlt
                  ? sanitizeAltText(mobileImageAlt)
                  : 'Product Image'
              }
              className="absolute inset-0 w-full h-full object-cover"
              src={mobileImageSrc}
              loading="eager"
            />
          </picture>
        </>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gray-900 opacity-50"
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center lg:px-0 xl:h-full xl:py-0 xl:justify-center">
        <h1
          className="text-4xl font-bold tracking-tight text-white lg:text-6xl"
          dangerouslySetInnerHTML={{__html: brandName}}
        ></h1>
        <p className="mt-4 text-xl text-white">{description}</p>
        <Link
          prefetch="intent"
          to={collectionLink}
          className="mt-8 inline-block rounded-md border border-transparent bg-white px-8 py-3 text-base font-medium text-gray-900 hover:bg-gray-100"
        >
          Shop The Collection
        </Link>
      </div>
    </div>
  );
}

function Categories({items}: {items: any}) {
  return (
    <section
      aria-labelledby="category-heading"
      className="pt-6 sm:pt-8 xl:mx-auto xl:px-8 2xl:p-0"
    >
      <div className="px-4 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8 xl:px-0">
        <h2
          id="category-heading"
          className="text-2xl font-bold tracking-tight text-gray-900 2xl:sr-only"
        >
          Shop by Category
        </h2>
      </div>

      <div className="mt-4 flow-root 2xl:mt-0">
        <div className="-my-2">
          <div className="relative box-content h-[340px] 2xl:h-[80vh] overflow-x-auto py-2 xl:overflow-visible">
            <div className="absolute flex space-x-1 px-4 sm:px-6 lg:px-8 xl:relative xl:grid xl:grid-cols-5 xl:gap-x-1 xl:space-x-0 xl:px-0 2xl:gap-x-0">
              {items.map((item: any, index: any) => (
                <motion.div
                  key={item.title}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{once: true}}
                  variants={itemVariants}
                >
                  <Link
                    key={item.title}
                    prefetch="intent"
                    to={`/collections/${item.link.reference.store.slug.current}?sort_by=created-descending`}
                    className="relative flex h-80 w-56 flex-col overflow-hidden p-6 hover:opacity-75 xl:w-auto 2xl:h-[80vh]"
                  >
                    <span aria-hidden="true" className="absolute inset-0">
                      <img
                        src={item.image.asset.url}
                        alt={`${item.title} category`}
                        className="h-full w-full object-cover object-center rounded-none"
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-gray-800 opacity-50"
                    />
                    <span className="relative mt-auto text-center text-xl font-bold text-white font-helvetica sm:text-2xl 2xl:text-4xl">
                      {item.title}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeaturedCollectionProps {
  title: string;
  description: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
}

function FeaturedCollection({
  title,
  description,
  href,
  imageSrc,
  imageAlt,
  videoSrc,
}: FeaturedCollectionProps) {
  return (
    <section
      aria-labelledby="social-impact-heading"
      className="mx-auto w-full h-screen"
    >
      <div className="relative overflow-hidden h-full">
        <div className="absolute inset-0">
          {videoSrc ? (
            <video
              autoPlay
              loop
              muted
              onContextMenu={(e) => e.preventDefault()}
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              src={videoSrc}
            />
          ) : (
            <img
              src={imageSrc}
              alt={imageAlt || 'Featured Collection Image'}
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>
        <div className="relative h-full flex flex-col justify-center bg-gray-900 bg-opacity-25 px-6 py-32 sm:px-12 sm:py-40 lg:px-16">
          <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
            <h2
              id="social-impact-heading"
              className="text-4xl font-bold tracking-tight text-white sm:text-6xl"
            >
              <span className="block sm:inline">{title}</span>
            </h2>
            <p className="mt-3 text-xl text-white">{description}</p>
            <Link
              to={`${href}?sort_by=created-descending`}
              prefetch="intent"
              className="mt-8 block w-full rounded-md border border-transparent bg-white px-8 py-3 text-base font-medium text-gray-900 hover:bg-gray-100 sm:w-[40%]"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Collections({items}: {items: any}) {
  return (
    <section
      aria-labelledby="collection-heading"
      className="mx-auto max-w-xl px-4 pt-6 sm:max-w-[1440px]"
    >
      <h2
        id="collection-heading"
        className="text-2xl font-bold tracking-tight text-gray-900"
      >
        Shop by Collection
      </h2>
      <p className="mt-2 text-base text-gray-500">
        Shop our unique collections of designer swimwear from around the world.
      </p>

      <HoverEffect items={items} />
    </section>
  );
}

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

function StoreLocations({stores}: {stores: Store[]}) {
  return (
    <section
      aria-labelledby="collection-heading"
      className="mx-auto px-4 py-6 sm:px-6 sm:pt-8 lg:px-8"
    >
      <div className="flex items-center justify-between">
        <h2
          id="category-heading"
          className="text-2xl font-bold tracking-tight text-gray-900"
        >
          Store Locations
        </h2>
        <Link
          to="/pages/store-info"
          className="text-sm font-semibold text-pink-600 hover:text-pink-500"
        >
          View store hours
          <span aria-hidden="true"> &rarr;</span>
        </Link>
      </div>
      <div className="mt-10 space-y-1 lg:grid lg:grid-cols-3 lg:gap-1.5 lg:space-y-0">
        {stores.map((store, index) => (
          <motion.div
            key={store.name}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{once: true}}
            variants={itemVariants}
          >
            <StoreLocation store={store} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function StoreLocation({store}: {store: Store}) {
  return (
    <a
      className="group block"
      href={store.mapLink}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div
        aria-hidden="true"
        className="aspect-h-2 aspect-w-3 overflow-hidden lg:aspect-h-6 lg:aspect-w-5 group-hover:opacity-75"
      >
        <img
          src={store.image}
          alt={store.alt}
          width={471}
          height={471}
          style={{aspectRatio: '1/1'}}
          className="h-full w-full object-cover object-center rounded-none"
        />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-gray-900 font-helvetica">
        {store.name}
      </h3>
      <div className="h-20 flex flex-col lg:justify-between">
        <p className="mt-2 text-sm text-gray-500">{store.address}</p>
        <p className="mt-2 text-sm text-gray-500">{store.phone}</p>
      </div>
    </a>
  );
}
