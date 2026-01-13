import React, { useState } from 'react';
import { PAGES } from './constants';
import { CoverPage } from './components/CoverPage';
import { ContentPage } from './components/ContentPage';
import { SummaryPage } from './components/SummaryPage';
import { Dashboard } from './components/dashboard';

type ViewMode = 'dashboard' | 'pdf';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('dashboard');

  const handlePrint = () => {
    window.print();
  };

  // Dashboard View
  if (view === 'dashboard') {
    return <Dashboard onNavigateToPDF={() => setView('pdf')} />;
  }

  // PDF View
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8 print:py-0 print:bg-white print:block">

      {/* Control Bar - Hidden when printing */}
      <div className="w-full max-w-[210mm] mb-8 flex justify-between items-center px-4 no-print">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setView('dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </button>
          <div className="h-6 w-px bg-slate-300"></div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">PDF Generator</h1>
            <p className="text-sm text-slate-500">Preview Mode</p>
          </div>
        </div>
        <button
          onClick={handlePrint}
          className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded shadow-lg flex items-center gap-2 transition-all font-medium text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export as PDF
        </button>
      </div>

      {/* Document Container - Centered on screen, normal flow in print */}
      <div className="flex flex-col gap-8 print:gap-0 print:block">
        {PAGES.map((page, index) => {
          // Page 1: Cover
          if (index === 0) {
            return (
              <div key={page.id} className="print:block print:w-full print:h-screen">
                <CoverPage title={page.title} subtitle={page.subtitle || ""} />
              </div>
            );
          }

          // Page 12: Summary
          if (index === PAGES.length - 1) {
             return (
              <div key={page.id} className="print:block print:w-full print:h-screen">
                <SummaryPage data={page} pageNumber={page.id} />
              </div>
            );
          }

          // Pages 2-11: Content
          return (
            <div key={page.id} className="print:block print:w-full print:h-screen">
              <ContentPage data={page} pageNumber={page.id} />
            </div>
          );
        })}
      </div>

      <div className="mt-12 text-center text-slate-400 text-sm no-print pb-8">
        <p>Tip: In the print dialog, ensure "Background graphics" is checked.</p>
        <p>Set Margins to "None" for best results.</p>
      </div>
    </div>
  );
};

export default App;
