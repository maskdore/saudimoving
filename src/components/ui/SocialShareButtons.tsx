'use client';

import React, { useState } from 'react';
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  TelegramShareButton,
  LinkedinShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
  TelegramIcon,
  LinkedinIcon,
} from 'react-share';
import { motion, AnimatePresence } from 'framer-motion';

interface SocialShareButtonsProps {
  url: string;
  title: string;
  description?: string;
  hashtags?: string[];
  className?: string;
  iconSize?: number;
  vertical?: boolean;
  showLabel?: boolean;
  floating?: boolean;
  position?: 'left' | 'right';
}

const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({
  url,
  title,
  description = '',
  hashtags = [],
  className = '',
  iconSize = 32,
  vertical = false,
  showLabel = false,
  floating = false,
  position = 'left',
}) => {
  const [isExpanded, setIsExpanded] = useState(!floating);
  const [activeButton, setActiveButton] = useState<string | null>(null);

  const containerVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      x: position === 'left' ? -50 : 50,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 25,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
    collapsed: {
      width: 'auto',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 25,
      }
    },
    expanded: {
      width: 'auto',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 25,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.8 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }
    },
    hover: { 
      scale: 1.15,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 10,
      }
    },
    tap: {
      scale: 0.95,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 10,
      }
    }
  };

  const labelVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20,
        delay: 0.1,
      }
    }
  };

  const toggleVariants = {
    closed: { rotate: 0 },
    open: { rotate: 45 }
  };

  const handleButtonHover = (name: string) => {
    setActiveButton(name);
  };

  const handleButtonLeave = () => {
    setActiveButton(null);
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const baseClassName = `
    ${vertical ? 'flex-col' : 'flex-row'} 
    gap-2 
    ${className}
    ${floating ? 'fixed z-50 p-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg' : ''}
    ${floating && position === 'left' ? 'left-4' : ''}
    ${floating && position === 'right' ? 'right-4' : ''}
    ${floating ? 'top-1/2 transform -translate-y-1/2' : ''}
  `;

  return (
    <motion.div 
      className={`flex ${baseClassName}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      layout
    >
      {floating && (
        <motion.button
          className="bg-primary text-white p-2 rounded-full mb-2 self-center"
          onClick={toggleExpand}
          variants={toggleVariants}
          animate={isExpanded ? "open" : "closed"}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isExpanded ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </motion.button>
      )}

      <AnimatePresence>
        {(!floating || isExpanded) && (
          <motion.div 
            className={`flex ${vertical ? 'flex-col' : 'flex-row'} gap-2`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.div 
              variants={itemVariants} 
              whileHover="hover"
              whileTap="tap"
              onMouseEnter={() => handleButtonHover('facebook')}
              onMouseLeave={handleButtonLeave}
              className="relative"
            >
              <FacebookShareButton url={url} title={title} hashtag={hashtags.length > 0 ? `#${hashtags[0]}` : undefined}>
                <FacebookIcon size={iconSize} round />
                {showLabel && activeButton === 'facebook' && (
                  <motion.span 
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap"
                    variants={labelVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    مشاركة على فيسبوك
                  </motion.span>
                )}
              </FacebookShareButton>
            </motion.div>

            <motion.div 
              variants={itemVariants} 
              whileHover="hover"
              whileTap="tap"
              onMouseEnter={() => handleButtonHover('twitter')}
              onMouseLeave={handleButtonLeave}
              className="relative"
            >
              <TwitterShareButton url={url} title={title} hashtags={hashtags}>
                <TwitterIcon size={iconSize} round />
                {showLabel && activeButton === 'twitter' && (
                  <motion.span 
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap"
                    variants={labelVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    مشاركة على تويتر
                  </motion.span>
                )}
              </TwitterShareButton>
            </motion.div>

            <motion.div 
              variants={itemVariants} 
              whileHover="hover"
              whileTap="tap"
              onMouseEnter={() => handleButtonHover('whatsapp')}
              onMouseLeave={handleButtonLeave}
              className="relative"
            >
              <WhatsappShareButton url={url} title={title}>
                <WhatsappIcon size={iconSize} round />
                {showLabel && activeButton === 'whatsapp' && (
                  <motion.span 
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap"
                    variants={labelVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    مشاركة على واتساب
                  </motion.span>
                )}
              </WhatsappShareButton>
            </motion.div>

            <motion.div 
              variants={itemVariants} 
              whileHover="hover"
              whileTap="tap"
              onMouseEnter={() => handleButtonHover('telegram')}
              onMouseLeave={handleButtonLeave}
              className="relative"
            >
              <TelegramShareButton url={url} title={title}>
                <TelegramIcon size={iconSize} round />
                {showLabel && activeButton === 'telegram' && (
                  <motion.span 
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap"
                    variants={labelVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    مشاركة على تيليجرام
                  </motion.span>
                )}
              </TelegramShareButton>
            </motion.div>

            <motion.div 
              variants={itemVariants} 
              whileHover="hover"
              whileTap="tap"
              onMouseEnter={() => handleButtonHover('linkedin')}
              onMouseLeave={handleButtonLeave}
              className="relative"
            >
              <LinkedinShareButton url={url} title={title} summary={description} source="Saudi Moving">
                <LinkedinIcon size={iconSize} round />
                {showLabel && activeButton === 'linkedin' && (
                  <motion.span 
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap"
                    variants={labelVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    مشاركة على لينكد إن
                  </motion.span>
                )}
              </LinkedinShareButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SocialShareButtons;
