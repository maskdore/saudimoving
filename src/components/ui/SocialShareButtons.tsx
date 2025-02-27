'use client';

import React from 'react';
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
import { motion } from 'framer-motion';

interface SocialShareButtonsProps {
  url: string;
  title: string;
  description?: string;
  hashtags?: string[];
  className?: string;
  iconSize?: number;
  vertical?: boolean;
}

const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({
  url,
  title,
  description = '',
  hashtags = [],
  className = '',
  iconSize = 32,
  vertical = false,
}) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }
    },
    hover: { 
      scale: 1.1,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 10,
      }
    },
  };

  return (
    <motion.div 
      className={`flex ${vertical ? 'flex-col' : 'flex-row'} gap-2 ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} whileHover="hover">
        <FacebookShareButton url={url} title={title} hashtag={hashtags.length > 0 ? `#${hashtags[0]}` : undefined}>
          <FacebookIcon size={iconSize} round />
        </FacebookShareButton>
      </motion.div>

      <motion.div variants={itemVariants} whileHover="hover">
        <TwitterShareButton url={url} title={title} hashtags={hashtags}>
          <TwitterIcon size={iconSize} round />
        </TwitterShareButton>
      </motion.div>

      <motion.div variants={itemVariants} whileHover="hover">
        <WhatsappShareButton url={url} title={title}>
          <WhatsappIcon size={iconSize} round />
        </WhatsappShareButton>
      </motion.div>

      <motion.div variants={itemVariants} whileHover="hover">
        <TelegramShareButton url={url} title={title}>
          <TelegramIcon size={iconSize} round />
        </TelegramShareButton>
      </motion.div>

      <motion.div variants={itemVariants} whileHover="hover">
        <LinkedinShareButton url={url} title={title} summary={description} source="Saudi Moving">
          <LinkedinIcon size={iconSize} round />
        </LinkedinShareButton>
      </motion.div>
    </motion.div>
  );
};

export default SocialShareButtons;
