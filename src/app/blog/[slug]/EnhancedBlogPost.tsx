'use client';

import React, { useEffect, useState } from 'react';
import '@/app/blog/blog.css';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SocialShareButtons from '@/components/ui/SocialShareButtons';
import TableOfContents from '@/components/ui/TableOfContents';
import AnimatedContent from '@/components/ui/AnimatedContent';
import CalloutBox from '@/components/ui/CalloutBox';
import StyledTable from '@/components/ui/StyledTable';
import { PostWithRelations } from '@/data/blog/posts';

interface EnhancedBlogPostProps {
  post: PostWithRelations;
  contentHtml: string;
  formattedDate: string;
  relatedPosts: PostWithRelations[];
}

const EnhancedBlogPost: React.FC<EnhancedBlogPostProps> = ({
  post,
  contentHtml,
  formattedDate,
  relatedPosts,
}) => {
  const [readingProgress, setReadingProgress] = useState(0);
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  
  const { ref: headerRef, inView: headerInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { ref: contentRef, inView: contentInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Add IDs to headings for table of contents
  useEffect(() => {
    const article = document.querySelector('article');
    if (!article) return;

    const headings = article.querySelectorAll('h2, h3, h4, h5, h6');
    headings.forEach((heading) => {
      if (!heading.id) {
        const id = heading.textContent
          ?.toLowerCase()
          .replace(/[^\w\s]/g, '')
          .replace(/\s+/g, '-');
        if (id) heading.id = id;
      }
    });
  }, [contentHtml]);

  // Track reading progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setReadingProgress(progress);
      
      // Show scroll to top button after scrolling down a bit
      setShowScrollToTop(window.scrollY > 500);
      
      // Update active section based on scroll position
      const article = document.querySelector('article');
      if (article) {
        const headings = Array.from(article.querySelectorAll('h2, h3, h4, h5, h6'));
        
        // Find the heading that's currently in view
        for (let i = headings.length - 1; i >= 0; i--) {
          const heading = headings[i];
          const rect = heading.getBoundingClientRect();
          
          if (rect.top <= 100) {
            setActiveSection(heading.id);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Process content HTML to add interactive elements
  useEffect(() => {
    // This would be a good place to enhance the HTML with interactive elements
    // For example, adding lightbox to images, syntax highlighting to code blocks, etc.
    const article = document.querySelector('article');
    if (!article) return;
    
    // Add lightbox to images
    const images = article.querySelectorAll('img:not(.no-lightbox)');
    images.forEach((img) => {
      img.classList.add('cursor-pointer', 'transition-transform', 'hover:scale-105');
      img.addEventListener('click', () => {
        // Implement lightbox functionality here
        console.log('Lightbox for', img.getAttribute('src'));
      });
    });
    
    // Add copy button to code blocks
    const codeBlocks = article.querySelectorAll('pre code');
    codeBlocks.forEach((codeBlock) => {
      const pre = codeBlock.parentElement;
      if (!pre) return;
      
      const copyButton = document.createElement('button');
      copyButton.className = 'absolute top-2 right-2 p-1 rounded bg-gray-700 text-white text-xs hover:bg-gray-600 transition-colors';
      copyButton.textContent = 'نسخ';
      copyButton.addEventListener('click', () => {
        navigator.clipboard.writeText(codeBlock.textContent || '');
        copyButton.textContent = 'تم النسخ!';
        setTimeout(() => {
          copyButton.textContent = 'نسخ';
        }, 2000);
      });
      
      pre.style.position = 'relative';
      pre.appendChild(copyButton);
    });
  }, [contentHtml]);

  // Get the current URL for sharing
  const shareUrl = typeof window !== 'undefined' 
    ? window.location.href 
    : `https://saudimoving.com/blog/${post.slug}`;

  // Example data for a styled table that might be used in the blog
  const exampleTableHeaders = ['الخدمة', 'السعر', 'الوقت المتوقع'];
  const exampleTableRows = [
    ['نقل أثاث منزلي', '500-1500 ريال', '4-8 ساعات'],
    ['نقل أثاث مكتبي', '800-2000 ريال', '6-10 ساعات'],
    ['تغليف وتخزين', '300-800 ريال', '2-4 ساعات'],
    ['فك وتركيب', '200-600 ريال', '3-6 ساعات'],
  ];

  return (
    <>
      {/* Reading Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50"
        style={{ width: `${readingProgress}%` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: readingProgress > 0 ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Floating Table of Contents */}
      <TableOfContents />
      
      {/* Floating Social Share */}
      <SocialShareButtons 
        url={shareUrl}
        title={post.title}
        description={post.excerpt}
        hashtags={post.tags}
        floating={true}
        position="right"
        showLabel={true}
        vertical={true}
      />
      
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollToTop && (
          <motion.button
            className="fixed bottom-6 right-6 p-3 rounded-full bg-primary text-white shadow-lg z-50"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
      
      <article className="py-8">
        {/* Post Header */}
        <motion.header 
          ref={headerRef}
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.categories.map((category) => (
              <Link
                key={category.id}
                href={`/blog/category/${category.slug}`}
                className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition"
              >
                {category.name}
              </Link>
            ))}
          </div>
          
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {post.title}
          </h1>
          
          {/* Meta */}
          <div className="flex items-center justify-between text-gray-600 mb-6">
            <div className="flex items-center">
              <div className="relative w-10 h-10 rounded-full overflow-hidden mr-3">
                <Image
                  src={post.author.image}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <Link
                  href={`/blog/author/${post.author.id}`}
                  className="font-medium text-primary hover:underline"
                >
                  {post.author.name}
                </Link>
                <div className="text-sm">
                  <time dateTime={post.date}>{formattedDate}</time>
                  <span className="mx-2">•</span>
                  <span>{post.readingTime} دقيقة قراءة</span>
                </div>
              </div>
            </div>
            
            {/* Social Share Buttons */}
            <div className="hidden md:block">
              <SocialShareButtons 
                url={shareUrl}
                title={post.title}
                description={post.excerpt}
                hashtags={post.tags}
                showLabel={true}
              />
            </div>
          </div>
        </motion.header>
        
        {/* Featured Image */}
        <AnimatedContent animation="scale" delay={0.2}>
          <div className="relative w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden mb-8 shadow-lg">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>
        </AnimatedContent>
        
        {/* Mobile Social Share Buttons */}
        <div className="md:hidden my-6 social-share-container">
          <SocialShareButtons 
            url={shareUrl}
            title={post.title}
            description={post.excerpt}
            hashtags={post.tags}
            className="justify-center"
            showLabel={true}
          />
        </div>
        
        {/* Post Content */}
        <div 
          ref={contentRef}
          className="prose prose-lg max-w-none blog-content"
        >
          {/* Lead paragraph */}
          <AnimatedContent animation="fadeIn" delay={0.3}>
            <p className="lead text-xl text-gray-700 mb-8">{post.excerpt}</p>
          </AnimatedContent>
          
          {/* Example Callout Box */}
          <AnimatedContent animation="slideUp" delay={0.4}>
            <CalloutBox 
              title="نصيحة مهمة" 
              type="tip"
              expandable={true}
            >
              <p>
                عند اختيار شركة نقل، تأكد من سؤالهم عن خبرتهم في التعامل مع الأثاث المشابه لأثاثك، 
                خاصة إذا كان لديك قطع ثمينة أو هشة تتطلب عناية خاصة.
              </p>
            </CalloutBox>
          </AnimatedContent>
          
          {/* Post content from markdown */}
          <AnimatedContent animation="fadeIn" delay={0.5}>
            <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
          </AnimatedContent>
          
          {/* Example Table */}
          <AnimatedContent animation="slideUp" delay={0.6}>
            <h3>أسعار خدمات النقل التقريبية</h3>
            <StyledTable 
              headers={exampleTableHeaders}
              rows={exampleTableRows}
              caption="الأسعار تقريبية وتختلف حسب المسافة وحجم الأثاث"
              sortable={true}
              searchable={true}
              animated={true}
              delay={0.1}
            />
          </AnimatedContent>
          
          {/* Warning Callout */}
          <AnimatedContent animation="slideUp" delay={0.7}>
            <CalloutBox 
              title="تنبيه" 
              type="warning"
            >
              <p>
                تأكد دائماً من الحصول على عقد مكتوب يوضح جميع تفاصيل الخدمة والأسعار قبل البدء في عملية النقل.
                هذا سيحميك من أي زيادات غير متوقعة في التكلفة.
              </p>
            </CalloutBox>
          </AnimatedContent>
          
          {/* Tags */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-bold mb-3">الوسوم</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog/tag/${encodeURIComponent(tag)}`}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
      
      {/* Author Bio */}
      <AnimatedContent animation="slideUp" delay={0.2}>
        <div className="author-bio">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="author-image">
              <Image
                src={post.author.image}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="author-info">
              <h3 className="author-name">{post.author.name}</h3>
              <p className="author-title">{post.author.title}</p>
              <p className="author-bio-text">{post.author.bio}</p>
              <div className="author-social">
                {post.author.linkedin && (
                  <a
                    href={post.author.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="author-social-link"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
                    </svg>
                  </a>
                )}
                {post.author.twitter && (
                  <a
                    href={post.author.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="author-social-link"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.054 10.054 0 01-3.127 1.184 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"></path>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </AnimatedContent>
      
      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <AnimatedContent animation="slideUp" delay={0.3}>
          <section className="my-12">
            <h2 className="text-2xl font-bold text-primary mb-6">مقالات ذات صلة</h2>
            <div className="related-posts-container">
              {relatedPosts.map((relatedPost, index) => (
                <motion.div 
                  key={relatedPost.id} 
                  className="related-post-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (index * 0.1) }}
                >
                  <div className="related-post-image">
                    <Image
                      src={relatedPost.coverImage}
                      alt={relatedPost.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="related-post-content">
                    <div className="related-post-meta">
                      <span>{formattedDate}</span>
                      <span className="mx-2">•</span>
                      <span>{relatedPost.readingTime} دقيقة قراءة</span>
                    </div>
                    <h3 className="related-post-title">
                      <Link href={`/blog/${relatedPost.slug}`}>
                        {relatedPost.title}
                      </Link>
                    </h3>
                    <p className="related-post-excerpt">
                      {relatedPost.excerpt}
                    </p>
                    <Link
                      href={`/blog/${relatedPost.slug}`}
                      className="related-post-link"
                    >
                      اقرأ المزيد
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </AnimatedContent>
      )}
      
      {/* Back to Blog */}
      <div className="text-center mt-12">
        <Link
          href="/blog"
          className="btn btn-primary inline-flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          العودة إلى المدونة
        </Link>
      </div>
    </>
  );
};

export default EnhancedBlogPost;
