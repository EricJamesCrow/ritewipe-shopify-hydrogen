import React from 'react';
import {motion} from 'framer-motion';

export default function MotionWrapper({
  duration = 0.4,
  loaded = true,
  children,
}: {
  duration?: number;
  loaded?: boolean;
  children: React.ReactNode;
}) {
  const imageVariants = {
    hidden: {opacity: 0, scale: 0.9},
    visible: {
      opacity: 1,
      scale: 1,
      transition: {duration: duration, ease: 'easeOut'},
    },
  };
  return (
    <motion.div
      initial="hidden"
      animate={loaded ? 'visible' : 'hidden'}
      variants={imageVariants}
      className="relative"
    >
      {children}
    </motion.div>
  );
}
