import {AnimatePresence, motion} from 'framer-motion';
import {Link} from '@remix-run/react';
import {useState} from 'react';
import {type ClassValue, clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    title: string;
    description: string;
    media: {asset: {url: string}}[];
    link: {reference: {store: {slug: {current: string}}}};
  }[];
  className?: string;
}) => {
  let [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-5',
        className,
      )}
    >
      {items.map((item, idx) => (
        <Link
          to={`/collections/${item?.link.reference.store.slug.current}`}
          key={item?.link.reference.store.slug.current}
          prefetch="intent"
          className="relative group block p-2 h-full w-full"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-pink-400 rounded-lg dark:bg-pink-800/[0.8] block"
                layoutId="hoverBackground"
                initial={{opacity: 0}}
                animate={{
                  opacity: 1,
                  transition: {duration: 0.15},
                }}
                exit={{
                  opacity: 0,
                  transition: {duration: 0.15, delay: 0.2},
                }}
              />
            )}
          </AnimatePresence>
          <Card imageSrc={item.media[0].asset.url} />
          {/* Replace h3 and p with motion.divs, so the transition is in sync */}
          <h3
            className={cn(
              'mt-4 text-lg font-semibold text-gray-900 relative z-20 transition-colors duration-100 font-helvetica',
              hoveredIndex === idx ? 'text-white' : 'text-gray-900',
            )}
          >
            {item.title}
          </h3>
          <p
            className={cn(
              'mt-2 text-sm relative z-20 transition-colors duration-100',
              hoveredIndex === idx ? 'text-white' : 'text-gray-500',
            )}
          >
            {item.description}
          </p>
        </Link>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children,
  imageSrc,
}: {
  className?: string;
  children?: React.ReactNode;
  imageSrc: string;
}) => {
  return (
    <div
      className={cn(
        'w-full h-80 p-4 overflow-hidden bg-pink border border-transparent dark:border-white/[0.2] group-hover:border-pink-700 relative z-20',
        className,
      )}
      style={{
        backgroundImage: `url(${imageSrc})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="relative z-50 h-full">
        <div className="p-4 flex flex-col justify-between h-full">
          {children}
        </div>
      </div>
    </div>
  );
};
export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4 className={cn('text-zinc-100 font-bold tracking-wide mt-4', className)}>
      {children}
    </h4>
  );
};
export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <p
      className={cn(
        'mb-4 text-zinc-200 tracking-wide leading-relaxed text-sm',
        className,
      )}
    >
      {children}
    </p>
  );
};
