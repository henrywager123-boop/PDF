import React from 'react';
import { PageLayout } from './PageLayout';
import { PageContent } from '../types';
import { SOURCES } from '../constants';

interface SummaryPageProps {
  data: PageContent;
  pageNumber: number;
}

export const SummaryPage: React.FC<SummaryPageProps> = ({ data, pageNumber }) => {
  return (
    <PageLayout pageNumber={pageNumber} theme="dark">
      <div className="h-full flex flex-col">
        
        {/* Header */}
        <div className="mb-10 border-b border-gray-800 pb-6">
           <div className="text-[9px] text-gold uppercase tracking-[0.25em] font-bold mb-2">Final Report</div>
           <h2 className="text-3xl text-white font-display font-bold tracking-tight uppercase">
             {data.title}
           </h2>
        </div>

        {/* Executive Summary Main Body */}
        <div className="flex-grow flex flex-col justify-start space-y-8">
           {data.content.map((block, index) => {
             // Handle List - Styled as Key Takeaways
             if (block && typeof block === 'object' && 'type' in block && block.type === 'list') {
               return (
                 <div key={index} className="border border-gray-800 bg-[#151515] p-8">
                    <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-6 border-b border-gray-800 pb-2 inline-block">
                        Executive Action Plan
                    </h4>
                   <div className="grid grid-cols-1 gap-5">
                     {block.items.map((item, i) => (
                       <div key={i} className="flex items-start">
                          <div className="text-gold text-xs font-mono mr-4 mt-[2px]">{`0${i+1}`}</div>
                          <p className="text-gray-300 text-sm leading-relaxed font-light">{item}</p>
                       </div>
                     ))}
                   </div>
                 </div>
               );
             }
             // Handle Section - Styled as Final Conclusion
             if (block && typeof block === 'object' && 'type' in block && block.type === 'section') {
                return (
                    <div key={index} className="pl-6 border-l-2 border-gold">
                        <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-3">{block.title}</h4>
                        <p className="text-gray-400 text-sm leading-[1.8] font-serif-accent italic">{block.body}</p>
                    </div>
                );
             }
             // Standard Text
             if (typeof block === 'string') {
                return (
                    <p key={index} className="text-gray-300 text-sm leading-[1.8] text-justify">
                        {block}
                    </p>
                )
             }
             return null;
           })}
        </div>

        {/* Citations / Footnotes */}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <div className="flex items-center mb-4">
              <h4 className="text-[8px] uppercase tracking-widest text-gray-500 font-bold">Primary Sources & Regulatory References</h4>
          </div>
          
          <div className="grid grid-cols-2 gap-x-12 gap-y-2">
            {SOURCES.map((source, idx) => (
              <div key={idx} className="flex items-baseline">
                 <span className="text-[8px] text-gold font-mono mr-2">[{idx + 1}]</span>
                 <p className="text-[8px] text-gray-600 font-medium uppercase tracking-wide leading-tight">
                    {source}
                 </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </PageLayout>
  );
};