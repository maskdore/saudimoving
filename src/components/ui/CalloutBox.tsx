'use client';

import React, { ReactNode, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

type CalloutType = 'info' | 'tip' | 'warning' | 'danger' | 'success' | 'note' | 'highlight';

interface CalloutBoxProps {
  children: ReactNode;
  title?: string;
  type?: CalloutType;
  expandable?: boolean;
  className?: string;
  icon?: ReactNode;
  animated?: boolean;
  delay?: number;
}

const CalloutBox: React.FC<CalloutBoxProps> = ({
  children,
  title,
  type = 'info',
  expandable = false,
  className = '',
  icon,
  animated = true,
  delay = 0,
}) => {
  const [isExpanded, setIsExpanded] = useState(!expandable);
  const [isHovered, setIsHovered] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Auto-expand after a delay if expandable
  useEffect(() => {
    if (expandable && !isExpanded) {
      const timer = setTimeout(() => {
        setIsExpanded(true);
      }, 5000); // Auto-expand after 5 seconds to draw attention
      return () => clearTimeout(timer);
    }
  }, [expandable, isExpanded]);

  const getTypeStyles = (): { 
    bg: string; 
    border: string; 
    text: string; 
    hoverBg: string;
    icon: ReactNode;
    shadow: string;
  } => {
    switch (type) {
      case 'tip':
        return {
          bg: 'bg-accent/10',
          border: 'border-accent',
          text: 'text-accent-dark',
          hoverBg: 'hover:bg-accent/15',
          shadow: 'shadow-accent/20',
          icon: icon || (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
            </svg>
          ),
        };
      case 'warning':
        return {
          bg: 'bg-amber-50',
          border: 'border-amber-500',
          text: 'text-amber-700',
          hoverBg: 'hover:bg-amber-100',
          shadow: 'shadow-amber-200',
          icon: icon || (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          ),
        };
      case 'danger':
        return {
          bg: 'bg-red-50',
          border: 'border-red-500',
          text: 'text-red-700',
          hoverBg: 'hover:bg-red-100',
          shadow: 'shadow-red-200',
          icon: icon || (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          ),
        };
      case 'success':
        return {
          bg: 'bg-green-50',
          border: 'border-green-500',
          text: 'text-green-700',
          hoverBg: 'hover:bg-green-100',
          shadow: 'shadow-green-200',
          icon: icon || (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          ),
        };
      case 'note':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-500',
          text: 'text-blue-700',
          hoverBg: 'hover:bg-blue-100',
          shadow: 'shadow-blue-200',
          icon: icon || (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          ),
        };
      case 'highlight':
        return {
          bg: 'bg-purple-50',
          border: 'border-purple-500',
          text: 'text-purple-700',
          hoverBg: 'hover:bg-purple-100',
          shadow: 'shadow-purple-200',
          icon: icon || (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
            </svg>
          ),
        };
      case 'info':
      default:
        return {
          bg: 'bg-primary/10',
          border: 'border-primary',
          text: 'text-primary-dark',
          hoverBg: 'hover:bg-primary/15',
          shadow: 'shadow-primary/20',
          icon: icon || (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          ),
        };
    }
  };

  const { bg, border, text, hoverBg, shadow, icon: typeIcon } = getTypeStyles();

  const containerVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        type: 'spring',
        stiffness: 100,
        damping: 15,
        delay: delay,
      }
    },
    hover: { 
      scale: 1.01, 
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      transition: { 
        type: 'spring',
        stiffness: 400,
        damping: 10,
      }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { 
      opacity: 1, 
      height: 'auto',
      transition: { 
        type: 'spring',
        stiffness: 100,
        damping: 15,
      }
    },
    exit: { 
      opacity: 0, 
      height: 0,
      transition: { 
        type: 'spring',
        stiffness: 100,
        damping: 15,
      }
    }
  };

  const iconVariants = {
    initial: { rotate: 0 },
    expanded: { rotate: 180 },
  };

  return (
    <motion.div
      ref={ref}
      className={`rounded-lg border-r-4 ${border} ${bg} p-4 my-6 ${expandable ? hoverBg : ''} transition-colors ${shadow} ${className}`}
      initial={animated ? "hidden" : "visible"}
      animate={animated && inView ? "visible" : animated ? "hidden" : "visible"}
      variants={containerVariants}
      whileHover={expandable ? "hover" : undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={`flex items-start ${expandable ? 'cursor-pointer' : ''}`}
        onClick={expandable ? () => setIsExpanded(!isExpanded) : undefined}
      >
        <motion.div 
          className={`mr-3 ${text}`}
          animate={{ 
            scale: isHovered && expandable ? 1.1 : 1,
            rotate: isHovered && expandable ? 5 : 0,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 10 }}
        >
          {typeIcon}
        </motion.div>
        <div className="flex-1">
          {title && (
            <div className="flex items-center justify-between">
              <h4 className={`text-lg font-bold ${text} mb-1`}>
                {title}
              </h4>
              {expandable && (
                <motion.div
                  variants={iconVariants}
                  animate={isExpanded ? "expanded" : "initial"}
                  transition={{ duration: 0.3 }}
                  className={`${text} ml-2`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.div>
              )}
            </div>
          )}
          <AnimatePresence initial={false}>
            {(!expandable || isExpanded) && (
              <motion.div
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {children}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default CalloutBox;
