import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ResultDisplay } from './components/ResultDisplay';
import { ParsedReservation } from './types';
import { extractReservationData } from './services/geminiService';
import { Toaster, toast } from 'react-hot-toast';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [parsedData, setParsedData] = useState<ParsedReservation | null>(null);

  const handleProcess = useCallback(async (text: string) => {
    if (!text.trim()) {
      toast.error("Please paste some email text first.");
      return;
    }

    setIsLoading(true);
    setParsedData(null);

    try {
      const result = await extractReservationData(text);
      setParsedData(result);
      toast.success("Data extracted successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to extract data. Please check the format or try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleClear = useCallback(() => {
    setParsedData(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800">
      <Toaster position="top-right" />
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold mb-4 text-slate-700 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Raw Email Content
              </h2>
              <InputForm 
                onProcess={handleProcess} 
                isLoading={isLoading} 
                onClear={handleClear}
              />
            </div>
            
            {/* Tips Section */}
            <div className="bg-brand-50 p-4 rounded-lg border border-brand-100 text-sm text-brand-800">
              <h3 className="font-semibold mb-2">Tip:</h3>
              <p>Paste the full body of the confirmation email (GetYourGuide, Viator, etc.). The AI will identify passenger names, dates, reference codes, and pickup points automatically.</p>
            </div>
          </div>

          <div className="flex flex-col h-full">
             <ResultDisplay 
               data={parsedData} 
               isLoading={isLoading} 
               onClear={handleClear}
             />
          </div>
        </div>
      </main>

      <footer className="bg-slate-100 py-6 text-center text-slate-500 text-sm border-t border-slate-200">
        <p>© {new Date().getFullYear()} Tour Data Extractor. Powered by Google Gemini 2.5.</p>
      </footer>
    </div>
  );
};

export default App;