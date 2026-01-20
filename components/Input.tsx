import React from 'react';
import { ChevronRight } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string; // Kept for interface compatibility, but unused in new design
  error?: string | null;
  action?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  className = '', 
  action,
  ...props 
}) => {
  return (
    <div className={`flex flex-col gap-2 ${className} font-mono w-full`}>
      <div className={`
        relative group flex items-center bg-term-card/50 border border-term-border rounded-lg px-4 py-3
        focus-within:border-term-accent focus-within:ring-1 focus-within:ring-term-accent/50
        transition-all duration-200
        ${error ? 'border-term-error/50 focus-within:border-term-error focus-within:ring-term-error/50' : ''}
      `}>
        {/* Prompt Symbol */}
        <div className="flex items-center text-term-accent mr-3 select-none font-bold">
           <span className="text-term-success mr-2">➜</span>
           <span className="text-blue-400 mr-2">~</span>
        </div>

        <input
          className="
            flex-1 bg-transparent text-term-text font-mono text-lg
            placeholder:text-term-muted/40
            focus:outline-none
          "
          autoComplete="off"
          spellCheck={false}
          {...props}
        />
        
        {action && (
          <div className="ml-2 flex-shrink-0">
            {action}
          </div>
        )}
      </div>
      
      {error && (
        <div className="flex items-center gap-2 text-term-error text-sm pl-2 animate-slide-up">
            <div className="w-1.5 h-1.5 bg-term-error rounded-full"></div>
            <span>{error}</span>
        </div>
      )}
    </div>
  );
};