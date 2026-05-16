import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold transition-all duration-300 rounded-full active:scale-95 uppercase tracking-widest text-[10px]';
  
  const variants = {
    primary: 'bg-brand-accent text-white shadow-lg shadow-brand-accent/20 hover:scale-[1.02]',
    secondary: 'bg-brand-dark text-white hover:bg-black',
    outline: 'border border-neutral-300 text-brand-dark hover:bg-neutral-50',
    ghost: 'text-neutral-500 hover:text-brand-ebony hover:bg-neutral-100/50',
  };
  
  const sizes = {
    sm: 'px-5 py-2',
    md: 'px-8 py-4 text-[11px]',
    lg: 'px-10 py-5 text-[12px]',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
