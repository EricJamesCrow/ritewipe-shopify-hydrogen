import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {type MetaFunction} from '@remix-run/react';
import {motion} from 'framer-motion';
import {type Store} from '~/lib/store';
import {useLoaderData} from '@remix-run/react';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.sanityContent) {
    return undefined;
  }
  return [
    {title: `Xandra Swimwear | Store Locations & Hours`},
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.sanityContent.data.storeLocation[0].image,
    },
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.sanityContent.data.storeLocation[1].image,
    },
    {
      tagName: 'link',
      rel: 'preload',
      as: 'image',
      href: data.sanityContent.data.storeLocation[2].image,
    },
  ];
};

export async function loader({context: {sanity}}: LoaderFunctionArgs) {
  const query = `
    *[_type == "store"][0]{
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
  `;
  const params = {id: 'store'};
  const sanityContent = await sanity.loadQuery(query, params);

  return defer({sanityContent});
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

export default function StoreInfo() {
  const {sanityContent} = useLoaderData<typeof loader>();
  const stores = sanityContent.data.storeLocation as Store[];
  return (
    <div className="flex flex-col gap-8 justify-center items-center mx-auto mb-8">
      <header>
        <h1 className="mt-16 text-3xl font-bold tracking-tight text-gray-900">
          Store Locations & Hours
        </h1>
      </header>
      <main className="px-4">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-center">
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
      </main>
    </div>
  );
}

function StoreLocation({store}: {store: Store}) {
  return (
    <div className="flex gap-4">
      <img
        loading="eager"
        src={store.image}
        alt={store.alt}
        width="200"
        height="267"
        style={{aspectRatio: '3/4'}}
      />
      <div className="mt-8 font-medium text-gray-900">
        <h2>{store.name}</h2>
        <div className="mt-4 text-xs flex flex-col gap-4">
          <div className="max-w-40">
            <p>{store.address}</p>
            <a
              className="underline"
              href={store.mapLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on map →
            </a>
          </div>
          <div>
            <p>{store.hours}</p>
            <p>
              {store.name === 'Carmel Shop'
                ? 'Weekends 10AM - 6PM'
                : 'Weekends 10AM - 7PM'}
            </p>
          </div>
          <p>{store.phone}</p>
        </div>
      </div>
    </div>
  );
}
