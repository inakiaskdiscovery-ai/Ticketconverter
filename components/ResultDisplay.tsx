import React, { useState, useEffect } from 'react';
import { ResultDisplayProps, ParsedReservation } from '../types';

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ data, isLoading, onClear }) => {
  const [editableResult, setEditableResult] = useState('');
  const [copied, setCopied] = useState(false);

  // Format the data into the specific string format requested whenever data changes
  useEffect(() => {
    if (data) {
      const parts = [];
      
      // 1. Name of tour
      parts.push(data.tourName);
      
      // 2. Option (if present)
      if (data.option) {
        parts.push(data.option);
      }
      
      // 3. Reservation code
      parts.push(data.reservationCode);
      
      // 4. Passenger line: Name x Adults, Children, Infants
      const paxDetails = [];
      
      if (data.adultCount > 0) {
        paxDetails.push(`${data.adultCount} adults`);
      }
      
      if (data.childrenCount > 0) {
        paxDetails.push(`${data.childrenCount} children`);
      }
      
      if (data.infantCount > 0) {
        paxDetails.push(`${data.infantCount} infants`);
      }
      
      // Fallback if no specific counts found but total exists (rare case given schema)
      if (paxDetails.length === 0 && data.totalPassengers > 0) {
        paxDetails.push(`${data.totalPassengers} passengers`);
      }

      parts.push(`${data.passengerName} x ${paxDetails.join(', ')}`);
      
      // 5. Date & Time
      parts.push(data.dateTime);
      
      // 6. Pickup (if present)
      if (data.pickupLocation) {
        parts.push(data.pickupLocation);
      }

      setEditableResult(parts.join('\n'));
    } else {
      setEditableResult('');
    }
  }, [data]);

  const handleCopy = async () => {
    if (!editableResult) return;
    try {
      await navigator.clipboard.writeText(editableResult);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  if (isLoading) {
    return (
      <div className="h-full bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-center flex-col gap-4 min-h-[300px]">
        <div className="relative w-16 h-16">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-100 rounded-full"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-brand-500 rounded-full animate-spin border-t-transparent"></div>
        </div>
        <p className="text-slate-500 animate-pulse">Analyzing reservation details...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="h-full bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 p-6 flex items-center justify-center min-h-[300px]">
        <div className="text-center text-slate-400 max-w-xs">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <p>Extracted booking details will appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-400 to-brand-600"></div>
      
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Formatted Result
        </h2>
        <button 
          onClick={onClear}
          className="text-xs text-slate-400 hover:text-red-500 transition-colors"
        >
          Clear
        </button>
      </div>

      <div className="flex-grow relative">
        <textarea
          className="w-full h-full min-h-[250px] p-4 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-mono text-sm leading-relaxed resize-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          value={editableResult}
          onChange={(e) => setEditableResult(e.target.value)}
          spellCheck={false}
        />
        <div className="absolute bottom-4 right-4 text-xs text-slate-300 pointer-events-none">
          Editable
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={handleCopy}
          className={`
            flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-200
            ${copied 
              ? 'bg-green-500 text-white shadow-inner' 
              : 'bg-brand-600 text-white shadow-md hover:bg-brand-700 hover:shadow-lg active:translate-y-0.5'}
          `}
        >
          {copied ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              Copy to Clipboard
            </>
          )}
        </button>
      </div>
    </div>
  );
};