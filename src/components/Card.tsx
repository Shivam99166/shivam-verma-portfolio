import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: 'div' | 'article' | 'section';
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  interactive = false,
  padding = 'md',
  as: Component = 'div',
  className = '',
  ...rest
}) => {
  const baseStyles = 'bg-[#191B20] border border-[#262930] rounded-xl transition-all duration-200';

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4 sm:p-5',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  const interactiveStyles = interactive
    ? 'hover:border-[#383D48] hover:bg-[#22252C] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 focus-within:ring-2 focus-within:ring-[#93B4FF]'
    : '';

  return (
    <Component
      className={`${baseStyles} ${paddingStyles[padding]} ${interactiveStyles} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
};
