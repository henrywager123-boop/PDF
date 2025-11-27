import React from 'react';
import { PageLayout } from './PageLayout';
import { DISCLAIMER } from '../constants';

interface CoverPageProps {
  title: string;
  subtitle: string;
}

export const CoverPage: React.FC<CoverPageProps> = ({ title, subtitle }) => {
  return (
    <PageLayout pageNumber={1} theme="dark">
      <div className="h-full flex flex-col justify-between text-center relative">
        
        {/* Top Branding */}
        <div className="w-full flex flex-col items-center pt-8">
            <div className="text-[9px] text-gold uppercase tracking-[0.35em] font-bold mb-4">
                Strategic Real Estate Briefing
            </div>
            <div className="w-[1px] h-12 bg-gray-800"></div>
        </div>

        {/* Centerpiece Title */}
        <div className="flex flex-col items-center justify-center relative z-20">
            <h1 className="text-5xl font-display font-bold text-white leading-[1.1] mb-8 tracking-tighter max-w-[140mm]">
              {title}
            </h1>
            
            <div className="w-24 h-1 bg-gold mb-8"></div>
            
            <p className="text-lg text-gray-400 font-light leading-relaxed max-w-[110mm] tracking-wide">
              {subtitle}
            </p>
        </div>

        {/* Bottom Disclaimer */}
        <div className="w-full flex flex-col items-center pb-8">
             <div className="w-full max-w-[100mm] border-t border-gray-800 pt-6">
                <p className="text-[8px] text-gray-600 leading-relaxed text-justify uppercase font-medium tracking-wide">
                     Disclaimer: {DISCLAIMER}
                </p>
             </div>
        </div>

        {/* Subtle Background Texture/Noise for Premium Feel (CSS generated) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>
      </div>
    </PageLayout>
  );
};