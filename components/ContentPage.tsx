import React from 'react';
import { PageLayout } from './PageLayout';
import { PageContent } from '../types';

interface ContentPageProps {
  data: PageContent;
  pageNumber: number;
}

export const ContentPage: React.FC<ContentPageProps> = ({ data, pageNumber }) => {
  return (
    <PageLayout pageNumber={pageNumber}>
      <div className="flex flex-col h-full">
        
        {/* Header Section */}
        <div className="w-full mb-10">
            <div className="flex flex-col border-b-[3px] border-institutional-black pb-4">
                <div className="flex justify-between items-baseline mb-2">
                     <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
                        Section {pageNumber < 10 ? `0${pageNumber - 1}` : pageNumber - 1}
                     </span>
                     <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold">
                        Tax Strategy Protocol
                     </span>
                </div>
                <h2 className="text-3xl font-display font-bold text-institutional-black tracking-tighter uppercase leading-none">
                   {data.title}
                </h2>
            </div>
        </div>

        {/* Body Content - Flex Grow to distribute space */}
        <div className="flex-grow flex flex-col justify-between pb-8">
          {data.content.map((block, index) => {
            // Standard Paragraph
            if (typeof block === 'string') {
              return (
                <div key={index} className="mb-4">
                  <p className="text-[14px] leading-[1.8] text-gray-800 font-normal text-justify-print tracking-normal">
                    {block}
                  </p>
                </div>
              );
            }
            
            // Highlighted Section
            if (block.type === 'section') {
              return (
                <div key={index} className="my-6 pl-0 border-t border-b border-gray-100 py-6">
                  <h3 className="text-base font-display font-bold text-institutional-black uppercase tracking-widest mb-3 text-gold">
                    {block.title}
                  </h3>
                  <p className="text-[14px] text-gray-600 leading-[1.8] font-medium text-justify-print">
                    {block.body}
                  </p>
                </div>
              );
            }

            // Structured List
            if (block.type === 'list') {
              return (
                <div key={index} className="my-6 bg-gray-50 p-8 border-l-4 border-institutional-black">
                  <ul className="flex flex-col gap-5">
                    {block.items.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-xs font-mono font-bold text-gold mr-4 mt-1 shrink-0">
                          {(i + 1).toString().padStart(2, '0')}
                        </span>
                        <span className="text-[14px] text-gray-900 font-medium leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }
            return null;
          })}
        </div>

      </div>
    </PageLayout>
  );
};