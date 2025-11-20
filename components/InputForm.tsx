import React, { useState, useRef } from 'react';
import { InputFormProps } from '../types';

export const InputForm: React.FC<InputFormProps> = ({ onProcess, isLoading, onClear }) => {
  const [text, setText] = useState('');
  const isPasting = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onProcess(text);
    }
  };

  const handlePaste = () => {
    // Set flag to indicate a paste event is occurring
    isPasting.current = true;
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);

    // If this change was triggered by a paste, process automatically
    if (isPasting.current) {
      isPasting.current = false;
      // Only auto-process if the content has some length
      if (newText.trim().length > 5) {
        onProcess(newText);
      }
    }
  };

  const handleClearInput = () => {
    setText('');
    onClear();
    // Focus back on textarea after clearing for better UX
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Allow Ctrl+Enter to submit
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onProcess(text);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
      <div className="relative mb-4 flex-grow">
        <textarea
          ref={textareaRef}
          className="w-full h-64 p-4 text-sm text-slate-700 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 resize-none font-mono pr-10 transition-shadow"
          placeholder="Paste the email content here...&#10;&#10;Example:&#10;Reference number: GYG123456&#10;Date: December 22, 2025&#10;Participants: 2 Adults..."
          value={text}
          onChange={handleChange}
          onPaste={handlePaste}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
        />
        
        {text && (
          <button
            type="button"
            onClick={handleClearInput}
            disabled={isLoading}
            className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm border border-slate-200 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all shadow-sm"
            title="Clear text"
            aria-label="Clear text"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading || !text.trim()}
        className={`
          w-full py-3 px-4 rounded-lg font-semibold text-white transition-all shadow-md
          ${isLoading || !text.trim() 
            ? 'bg-slate-300 cursor-not-allowed' 
            : 'bg-brand-600 hover:bg-brand-700 hover:shadow-lg active:translate-y-0.5'}
        `}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </span>
        ) : (
          'Extract Details'
        )}
      </button>
    </form>
  );
};