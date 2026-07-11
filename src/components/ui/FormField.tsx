import { forwardRef } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react';

// 1. FormField dengan forwardRef
interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, required, hint, className = '', ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-steel-200">
          {label}
          {required && <span className="text-steel-400 ml-0.5">*</span>}
        </label>
        <input
          ref={ref}
          className={`w-full px-4 py-2.5 rounded-xl bg-navy-850/60 border text-portal-bright placeholder-steel-400/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-steel-400/30 ${
            error ? 'border-red-500/40' : 'border-steel-300/15 focus:border-steel-300/40'
          } ${className}`}
          {...props}
        />
        {hint && !error && <p className="text-xs text-steel-400">{hint}</p>}
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);

// 2. TextAreaField dengan forwardRef
interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  required?: boolean;
}

export const TextAreaField = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, required, className = '', ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-steel-200">
          {label}
          {required && <span className="text-steel-400 ml-0.5">*</span>}
        </label>
        <textarea
          ref={ref}
          className={`w-full px-4 py-2.5 rounded-xl bg-navy-850/60 border text-portal-bright placeholder-steel-400/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-steel-400/30 resize-none ${
            error ? 'border-red-500/40' : 'border-steel-300/15 focus:border-steel-300/40'
          } ${className}`}
          {...props}
        />
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);

// 3. SelectField dengan forwardRef
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  children: ReactNode;
}

export const SelectField = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, children, className = '', ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-steel-200">{label}</label>
        <select
          ref={ref}
          className={`w-full px-4 py-2.5 rounded-xl bg-navy-850/60 border text-portal-bright transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-steel-400/30 ${
            error ? 'border-red-500/40' : 'border-steel-300/15 focus:border-steel-300/40'
          } ${className}`}
          {...props}
        >
          {children}
        </select>
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);