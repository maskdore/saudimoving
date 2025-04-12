'use client';

import React, { ReactNode, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface StyledTableProps {
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
  className?: string;
  striped?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
  compact?: boolean;
  responsive?: boolean;
  headerBgColor?: string;
  headerTextColor?: string;
  sortable?: boolean;
  searchable?: boolean;
  pagination?: boolean;
  rowsPerPage?: number;
  animated?: boolean;
  delay?: number;
  highlightOnHover?: boolean;
  roundedCorners?: boolean;
  stickyHeader?: boolean;
}

const StyledTable: React.FC<StyledTableProps> = ({
  headers,
  rows,
  caption,
  className = '',
  striped = true,
  hoverable = true,
  bordered = true,
  compact = false,
  responsive = true,
  headerBgColor = 'bg-primary',
  headerTextColor = 'text-white',
  sortable = false,
  searchable = false,
  pagination = false,
  rowsPerPage = 10,
  animated = true,
  delay = 0,
  highlightOnHover = true,
  roundedCorners = true,
  stickyHeader = false,
}) => {
  const [sortColumn, setSortColumn] = useState<number | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Sort rows based on the selected column and direction
  const sortedRows = [...rows].sort((a, b) => {
    if (sortColumn === null) return 0;
    
    const aValue = a[sortColumn];
    const bValue = b[sortColumn];
    
    // Handle different types of values
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    const aString = String(aValue).toLowerCase();
    const bString = String(bValue).toLowerCase();
    
    if (sortDirection === 'asc') {
      return aString.localeCompare(bString);
    } else {
      return bString.localeCompare(aString);
    }
  });

  // Filter rows based on search term
  const filteredRows = sortedRows.filter(row => {
    if (!searchTerm) return true;
    
    return row.some(cell => 
      String(cell).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Paginate rows
  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);
  const paginatedRows = pagination 
    ? filteredRows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
    : filteredRows;

  // Handle sort
  const handleSort = (columnIndex: number) => {
    if (!sortable) return;
    
    if (sortColumn === columnIndex) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnIndex);
      setSortDirection('asc');
    }
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Animation variants
  const tableVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
        delay,
        staggerChildren: 0.05,
      },
    },
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      }
    },
    hover: {
      scale: highlightOnHover ? 1.005 : 1,
      backgroundColor: 'rgba(249, 250, 251, 1)',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }
    }
  };

  const headerVariants = {
    hover: {
      backgroundColor: sortable ? 'rgba(0, 0, 0, 0.1)' : 'inherit',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }
    }
  };

  // Classes
  const tableClasses = `
    w-full 
    ${bordered ? 'border border-gray-200' : ''} 
    ${roundedCorners ? 'rounded-lg overflow-hidden' : ''}
    ${className}
  `;
  
  const thClasses = `
    ${headerBgColor} 
    ${headerTextColor} 
    ${compact ? 'px-3 py-2' : 'px-6 py-3'} 
    text-right
    ${sortable ? 'cursor-pointer select-none' : ''}
    ${stickyHeader ? 'sticky top-0' : ''}
  `;
  
  const tdClasses = `
    ${compact ? 'px-3 py-2' : 'px-6 py-4'} 
    ${bordered ? 'border-b border-gray-200' : ''}
  `;

  const tableContent = (
    <motion.div
      ref={ref}
      variants={tableVariants}
      initial={animated ? "hidden" : "visible"}
      animate={animated && inView ? "visible" : animated ? "hidden" : "visible"}
      className="w-full"
    >
      {searchable && (
        <div className="mb-4 flex">
          <input
            type="text"
            placeholder="بحث..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-full"
          />
        </div>
      )}
      
      <motion.table className={tableClasses}>
        {caption && (
          <caption className="p-2 text-gray-600 text-sm font-medium">{caption}</caption>
        )}
        <thead>
          <tr>
            {headers.map((header, index) => (
              <motion.th
                key={index}
                className={`${thClasses} ${sortColumn === index ? 'font-bold' : ''}`}
                onClick={() => handleSort(index)}
                whileHover={sortable ? "hover" : undefined}
                variants={headerVariants}
              >
                <div className="flex items-center justify-end">
                  {header}
                  {sortable && sortColumn === index && (
                    <span className="mr-2">
                      {sortDirection === 'asc' ? '▲' : '▼'}
                    </span>
                  )}
                </div>
              </motion.th>
            ))}
          </tr>
        </thead>
        <tbody>
          <AnimatePresence>
            {paginatedRows.map((row, rowIndex) => (
              <motion.tr
                key={rowIndex}
                variants={rowVariants}
                className={`
                  ${striped && rowIndex % 2 === 1 ? 'bg-gray-50' : 'bg-white'}
                  ${hoverable ? 'transition-colors duration-150' : ''}
                `}
                whileHover={hoverable ? "hover" : undefined}
                onMouseEnter={() => setHoveredRow(rowIndex)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className={tdClasses}>
                    {cell}
                  </td>
                ))}
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </motion.table>
      
      {pagination && totalPages > 1 && (
        <div className="mt-4 flex justify-center items-center space-x-2 rtl:space-x-reverse">
          <button
            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded-md ${
              currentPage === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-primary text-white hover:bg-primary-dark'
            }`}
          >
            السابق
          </button>
          
          <div className="flex space-x-1 rtl:space-x-reverse">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              
              return (
                <button
                  key={i}
                  onClick={() => handlePageChange(pageNum)}
                  className={`w-8 h-8 flex items-center justify-center rounded-md ${
                    currentPage === pageNum
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
          
          <button
            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded-md ${
              currentPage === totalPages
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-primary text-white hover:bg-primary-dark'
            }`}
          >
            التالي
          </button>
        </div>
      )}
    </motion.div>
  );

  if (responsive) {
    return (
      <div className="overflow-x-auto rounded-lg shadow-sm my-6">
        {tableContent}
      </div>
    );
  }

  return tableContent;
};

export default StyledTable;
