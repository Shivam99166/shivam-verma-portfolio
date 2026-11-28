import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neutral' | 'accent' | 'status-completed' | 'status-progress' | 'outline';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  icon,
  className = '',
}) => {
  const baseStyles = 'inline-flex items-center font-mono font-medium rounded-md tracking-tight select-none';

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[11px] gap-1',
    md: 'px-2.5 py-1 text-xs gap-1.5',
  };

  const variantStyles = {
    neutral: 'bg-[#101114] text-[#A1A1AA] border border-[#262930]',
    accent: 'bg-[#93B4FF]/10 text-[#93B4FF] border border-[#93B4FF]/25',
    'status-completed': 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    'status-progress': 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    outline: 'bg-transparent text-[#71717A] border border-[#262930]',
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {variant === 'status-completed' && (
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
      )}
      {variant === 'status-progress' && (
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
      )}
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
