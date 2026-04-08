import React from 'react';
import { motion } from 'framer-motion';

const AnimatedText = ({
  text,
  className = '',
  once = true,
  delay = 0,
}) => {
  // Split text into words, but preserve HTML/React elements if it's not a simple string
  // For simplicity, we'll assume it's just a string, or we split it.
  // Actually, split by word:
  const words = typeof text === 'string' ? text.split(' ') : [];

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { 
        staggerChildren: 0.08, 
        delayChildren: delay * i,
      },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  if (typeof text !== 'string') {
    // Fallback if children/elements are passed instead of a raw string
    return (
      <motion.div
        variants={child}
        initial="hidden"
        whileInView="visible"
        viewport={{ once }}
        className={className}
      >
        {text}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`flex flex-wrap ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          key={index}
          className="mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default AnimatedText;
