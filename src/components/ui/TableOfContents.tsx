'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  className?: string;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ className = '' }) => {
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [isOpen, setIsOpen] = useState(true);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  // Extract headings from the article
  useEffect(() => {
    const extractHeadings = () => {
      const article = document.querySelector('article');
      if (!article) return;

      const elements = Array.from(article.querySelectorAll('h2, h3, h4, h5, h6'));
      
      // Add IDs to headings that don't have them
      elements.forEach((el) => {
        if (!el.id) {
          const id = el.textContent
            ?.toLowerCase()
            .replace(/[^\w\s]/g, '')
            .replace(/\s+/g, '-');
          if (id) el.id = id;
        }
      });
      
      const items: TOCItem[] = elements
        .filter((el) => el.id) // Only include elements with IDs
        .map((el) => ({
          id: el.id,
          text: el.textContent || '',
          level: parseInt(el.tagName.substring(1)), // Get heading level (2 for h2, 3 for h3, etc.)
        }));

      setHeadings(items);
    };

    // Run once on mount
    extractHeadings();
    
    // Also run after a short delay to catch any dynamically rendered content
    const timer = setTimeout(extractHeadings, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  // Update active heading based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (headings.length === 0) return;

      // Find all headings that are in the viewport
      const headingElements = headings.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: 0 };
        const rect = el.getBoundingClientRect();
        return { id, top: rect.top };
      });

      // Find the heading that's closest to the top of the viewport
      const closestHeading = headingElements.reduce((prev, curr) => {
        if (curr.top <= 100 && curr.top > prev.top) return curr;
        return prev;
      }, { id: '', top: -Infinity });

      setActiveId(closestHeading.id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Call once to set initial state

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [headings]);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Add a small delay to ensure any animations have completed
      setTimeout(() => {
        const yOffset = -80; // Adjust this value based on your header height
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }, 100);
    }
  };

  if (headings.length === 0) return null;

  return (
    <motion.div
      ref={ref}
      className={`fixed left-4 top-1/3 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden ${className}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ 
        opacity: inView ? 1 : 0.6, 
        x: 0,
        width: isOpen ? 'auto' : '40px',
      }}
      transition={{ duration: 0.3 }}
      whileHover={{ opacity: 1 }}
    >
      <div className="flex items-center justify-between p-3 bg-primary text-white cursor-pointer" onClick={toggleOpen}>
        <AnimatePresence>
          {isOpen && (
            <motion.h3
              className="text-sm font-bold m-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              جدول المحتويات
            </motion.h3>
          )}
        </AnimatePresence>
        <button
          className="p-1 rounded-full hover:bg-primary-dark transition-colors"
          aria-label={isOpen ? 'إغلاق جدول المحتويات' : 'فتح جدول المحتويات'}
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="p-3 max-h-[50vh] overflow-y-auto"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <ul className="space-y-2 text-sm">
              {headings.map((heading) => (
                <li 
                  key={heading.id}
                  style={{ paddingRight: `${(heading.level - 2) * 0.75}rem` }}
                >
                  <a
                    href={`#${heading.id}`}
                    className={`block py-1 border-r-2 pr-2 transition-colors ${
                      activeId === heading.id
                        ? 'border-primary text-primary font-medium'
                        : 'border-transparent hover:border-gray-300 hover:text-primary'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHeading(heading.id);
                    }}
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default TableOfContents;
