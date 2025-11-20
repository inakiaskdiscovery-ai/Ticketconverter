import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-brand-600 text-white p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-none">Reservation Parser</h1>
            <p className="text-xs text-slate-500 mt-1">Format email data for your calendar</p>
          </div>
        </div>
        
        <div className="hidden md:block text-sm text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
           Supported: GetYourGuide, Viator, Klook, & more
        </div>
      </div>
    </header>
  );
};