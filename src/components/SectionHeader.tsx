import React from 'react';

export interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  kicker,
  title,
  description,
  action,
  align = 'left',
  className = '',
}) => {
  const alignmentClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-2.5 mb-8 sm:mb-12 ${alignmentClass} ${className}`}>
      {kicker && (
        <span className="font-mono text-xs uppercase tracking-wider text-[#93B4FF] select-none font-medium">
          {kicker.startsWith('//') ? kicker : `// ${kicker}`}
        </span>
      )}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 w-full">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F5]">
          {title}
        </h2>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {description && (
        <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-[65ch]">
          {description}
        </p>
      )}
    </div>
  );
};
