import React from 'react';

interface PageLayoutProps {
  children: React.ReactNode;
  pageNumber: number;
  className?: string;
  theme?: 'light' | 'dark';
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children, pageNumber, className = '', theme = 'light' }) => {
  const isDark = theme === 'dark';

  return (
    <div 
      className={`relative w-[210mm] h-[297mm] mx-auto overflow-hidden flex flex-col page-shadow print:shadow-none print-break-after ${
        isDark ? 'bg-institutional-black text-white' : 'bg-white text-black'
      } ${className}`}
    >
      {/* Institutional Top Border */}
      <div className={`absolute top-0 left-0 w-full h-[6px] ${isDark ? 'bg-gold' : 'bg-institutional-black'}`}></div>

      {/* Content Container 
          - pt-[30mm]: Top margin
          - pb-[30mm]: Bottom margin
          - px-[25mm]: Side margins 
      */}
      <div className="flex-grow px-[25mm] pt-[30mm] pb-[30mm] relative z-10 flex flex-col">
        {children}
      </div>
    </div>
  );
};