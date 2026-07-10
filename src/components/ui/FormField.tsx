import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
}

export function FormField({ label, error, required, hint, className = '', ...props }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-steel-200">
        {label}
        {required && <span className="text-steel-400 ml-0.5">*</span>}
      </label>
      <input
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

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  required?: boolean;
}

export function TextAreaField({ label, error, required, className = '', ...props }: TextAreaProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-steel-200">
        {label}
        {required && <span className="text-steel-400 ml-0.5">*</span>}
      </label>
      <textarea
        className={`w-full px-4 py-2.5 rounded-xl bg-navy-850/60 border text-portal-bright placeholder-steel-400/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-steel-400/30 resize-none ${
          error ? 'border-red-500/40' : 'border-steel-300/15 focus:border-steel-300/40'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  children: ReactNode;
}

export function SelectField({ label, error, children, className = '', ...props }: SelectProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-steel-200">{label}</label>
      <select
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
