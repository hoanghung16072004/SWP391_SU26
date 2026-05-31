import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
}

const variantStyles = {
  primary: 'bg-black text-white hover:bg-slate-900',
  secondary: 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50',
  ghost: 'bg-transparent text-slate-900 hover:bg-slate-100',
};

export default function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
