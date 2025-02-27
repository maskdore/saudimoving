'use client';

import React, { ReactNode, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface AnimatedContentProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  animation?: 'fadeIn' | 'slideUp' | 'slideRight' | 'slideLeft' | 'scale' | 'bounce' | 'none';
  duration?: number;
  once?: boolean;
}

const AnimatedContent: React.FC<AnimatedContentProps> = ({
  children,
  className = '',
  delay = 0,
  animation = 'fadeIn',
  duration = 0.6,
  once = true,
}) => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: once,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [inView, hasAnimated]);

  const getAnimationVariants = () => {
    switch (animation) {
      case 'fadeIn':
        return {
          hidden: { opacity: 0 },
          visible: { 
            opacity: 1,
            transition: { 
              duration: duration,
              delay,
            }
          },
        };
      case 'slideUp':
        return {
          hidden: { opacity: 0, y: 50 },
          visible: { 
            opacity: 1, 
            y: 0,
            transition: { 
              type: 'spring',
              stiffness: 100,
              damping: 15,
              delay,
              duration: duration,
            }
          },
        };
      case 'slideRight':
        return {
          hidden: { opacity: 0, x: -50 },
          visible: { 
            opacity: 1, 
            x: 0,
            transition: { 
              type: 'spring',
              stiffness: 100,
              damping: 15,
              delay,
              duration: duration,
            }
          },
        };
      case 'slideLeft':
        return {
          hidden: { opacity: 0, x: 50 },
          visible: { 
            opacity: 1, 
            x: 0,
            transition: { 
              type: 'spring',
              stiffness: 100,
              damping: 15,
              delay,
              duration: duration,
            }
          },
        };
      case 'scale':
        return {
          hidden: { opacity: 0, scale: 0.8 },
          visible: { 
            opacity: 1, 
            scale: 1,
            transition: { 
              type: 'spring',
              stiffness: 100,
              damping: 15,
              delay,
              duration: duration,
            }
          },
        };
      case 'bounce':
        return {
          hidden: { opacity: 0, y: 50 },
          visible: { 
            opacity: 1, 
            y: 0,
            transition: { 
              type: 'spring',
              stiffness: 400,
              damping: 8,
              delay,
              duration: duration,
            }
          },
        };
      case 'none':
      default:
        return {
          hidden: { opacity: 1 },
          visible: { opacity: 1 },
        };
    }
  };

  return (
    <motion.div
      ref={ref}
      className={`animated-element ${className}`}
      initial="hidden"
      animate={inView || hasAnimated ? 'visible' : 'hidden'}
      variants={getAnimationVariants()}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedContent;
