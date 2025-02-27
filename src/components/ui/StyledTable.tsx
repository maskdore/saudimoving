'use client';

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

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
}) => {
  const tableVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      }
    },
  };

  const tableClasses = `w-full ${bordered ? 'border border-gray-200' : ''} ${className}`;
  const thClasses = `${headerBgColor} ${headerTextColor} ${compact ? 'px-3 py-2' : 'px-6 py-3'} text-right`;
  const tdClasses = `${compact ? 'px-3 py-2' : 'px-6 py-4'} ${bordered ? 'border-b border-gray-200' : ''}`;

  const tableContent = (
    <motion.table 
      className={tableClasses}
      variants={tableVariants}
      initial="hidden"
      animate="visible"
    >
      {caption && <caption className="p-2 text-gray-600 text-sm">{caption}</caption>}
      <thead>
        <tr>
          {headers.map((header, index) => (
            <th key={index} className={thClasses}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <motion.tr
            key={rowIndex}
            variants={rowVariants}
            className={`
              ${striped && rowIndex % 2 === 1 ? 'bg-gray-50' : 'bg-white'}
              ${hoverable ? 'hover:bg-gray-100 transition-colors duration-150' : ''}
            `}
          >
            {row.map((cell, cellIndex) => (
              <td key={cellIndex} className={tdClasses}>
                {cell}
              </td>
            ))}
          </motion.tr>
        ))}
      </tbody>
    </motion.table>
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
