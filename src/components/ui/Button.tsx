import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost' | 'outline';
}

export default function Button({ variant = 'default', className = '', children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none';
  const variants: Record<string,string> = {
    default: 'bg-teal-700 text-white hover:bg-teal-800 px-4 py-2',
    ghost: 'bg-transparent text-gray-700 px-2 py-1',
    outline: 'bg-white border border-gray-200 text-gray-700 px-4 py-2',
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
