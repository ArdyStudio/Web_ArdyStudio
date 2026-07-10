import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'ghost' | 'outline' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', children, className = '', ...props }, ref) => {
    const base =
      'relative inline-flex items-center justify-center gap-2 font-display font-semibold tracking-wide rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-steel-400/50 disabled:opacity-50 disabled:cursor-not-allowed';

    const sizes: Record<Size, string> = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-base',
    };

    const variants: Record<Variant, string> = {
      primary:
        'text-portal-bright bg-gradient-to-br from-navy-400 to-steel-500 border border-steel-300/20 shadow-[0_4px_20px_rgba(74,106,138,0.3)] hover:from-steel-500 hover:to-steel-400 hover:shadow-[0_8px_30px_rgba(74,106,138,0.5)] hover:-translate-y-0.5',
      ghost:
        'text-steel-200 border border-steel-300/20 hover:bg-steel-600/15 hover:text-portal-bright hover:border-steel-300/35',
      outline:
        'text-portal-bright border border-steel-300/30 hover:bg-steel-600/10 hover:border-steel-300/50',
      danger:
        'text-red-300 bg-red-950/40 border border-red-500/30 hover:bg-red-900/40 hover:border-red-500/50',
    };

    return (
      <button
        ref={ref}
        className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
