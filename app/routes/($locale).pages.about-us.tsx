import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {type MetaFunction, useLoaderData} from '@remix-run/react';
import {motion} from 'framer-motion';
import {PortableText} from '@portabletext/react';

const PortableTextComponent = {
  block: {
    // @ts-ignore
    normal: ({children}) => <p className="-mb-1.5">{children}</p>,
  },
};

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.sanityContent) {
    return undefined;
  }
  return [
    {title: `Xandra Swimwear | About Us`},
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.sanityContent.data.images.image1.asset.url,
    },
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.sanityContent.data.images.image2.asset.url,
    },
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.sanityContent.data.images.image3.asset.url,
    },
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.sanityContent.data.images.image4.asset.url,
    },
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.sanityContent.data.images.image5.asset.url,
    },
  ];
};

export async function loader({context: {sanity}}: LoaderFunctionArgs) {
  const query = `
    *[_type == "about"][0]{
      title,
      description,
      images {
        image1 {
          asset -> {
            url
          }
        },
        image2 {
          asset -> {
            url
          }
        },
        image3 {
          asset -> {
            url
          }
        },
        image4 {
          asset -> {
            url
          }
        },
        image5 {
          asset -> {
            url
          }
        }
      }
    }
  `;
  const params = {id: 'about'};
  const sanityContent = await sanity.loadQuery(query, params);

  return defer({sanityContent});
}

export default function Page() {
  const {sanityContent} = useLoaderData<typeof loader>();
  const images = sanityContent.data.images;
  return (
    <div className="flex flex-col gap-8 justify-center items-center mx-auto mb-8">
      <header>
        <h1 className="sr-only">About Us</h1>
      </header>
      <main className="px-4">
        <div className="overflow-hidden my-8">
          <div className="mx-auto">
            <div className="mx-auto gap-x-14 lg:mx-0 lg:flex lg:max-w-none lg:items-center">
              <div className="w-full max-w-xl lg:shrink-0 xl:max-w-2xl">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                  {sanityContent.data.title}
                </h1>
                <div className="mt-6 text-lg text-gray-600 max-w-[420px] lg:max-w-full">
                  <PortableText
                    value={sanityContent.data.description}
                    // @ts-ignore
                    components={PortableTextComponent}
                  />
                </div>
              </div>
              <div className="max-w-[85vw] mt-14 flex justify-end gap-8 sm:-mt-44 sm:justify-start sm:pl-20 lg:mt-0 lg:pl-0">
                <div className="ml-auto w-44 flex-none space-y-8 pt-32 sm:ml-0 sm:pt-80 lg:order-last lg:pt-36 xl:order-none xl:pt-80">
                  <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{duration: 0.8, delay: 0.2}}
                    className="relative"
                  >
                    <img
                      src={images.image1.asset.url}
                      alt="Group of several people smiling for the camera in a festive setting with balloons and party attire."
                      loading="eager"
                      width={176}
                      height={264}
                      className="aspect-[2/3] w-full bg-gray-900/5 object-cover shadow-lg"
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gray-900/10" />
                  </motion.div>
                </div>
                <div className="mr-auto w-44 flex-none space-y-8 sm:mr-0 sm:pt-52 lg:pt-36">
                  <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{duration: 0.8, delay: 0.4}}
                    className="relative"
                  >
                    <img
                      src={images.image2.asset.url}
                      alt="Person standing on rocks by the sea, wearing a light-colored summer dress."
                      loading="eager"
                      width={176}
                      height={264}
                      className="aspect-[2/3] w-full bg-gray-900/5 object-cover shadow-lg"
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gray-900/10" />
                  </motion.div>
                  <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{duration: 0.8, delay: 0.6}}
                    className="relative"
                  >
                    <img
                      src={images.image3.asset.url}
                      alt="Person seated by a marina, with boats docked in the water behind them, wearing a light green dress."
                      loading="eager"
                      width={176}
                      height={264}
                      className="aspect-[2/3] w-full bg-gray-900/5 object-cover shadow-lg"
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gray-900/10" />
                  </motion.div>
                </div>
                <div className="w-44 flex-none space-y-8 pt-32 sm:pt-0">
                  <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{duration: 0.8, delay: 0.8}}
                    className="relative"
                  >
                    <img
                      src={images.image4.asset.url}
                      alt="Person lounging poolside in a colorful swimsuit with sunglasses and a straw hat, with a towel and plants in the background."
                      loading="eager"
                      width={176}
                      height={264}
                      className="aspect-[2/3] w-full bg-gray-900/5 object-cover shadow-lg"
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gray-900/10" />
                  </motion.div>
                  <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{duration: 0.8, delay: 1}}
                    className="relative"
                  >
                    <img
                      src={images.image5.asset.url}
                      alt="Pink storefront of a boutique with mannequins dressed in swimwear displayed in the window."
                      loading="eager"
                      width={176}
                      height={264}
                      className="aspect-[2/3] w-full bg-gray-900/5 object-cover shadow-lg"
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gray-900/10" />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
