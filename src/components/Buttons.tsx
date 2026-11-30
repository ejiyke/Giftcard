import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'disabled';
  children: ReactNode;
}

export function ActionButton({
  variant = 'primary',
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || variant === 'disabled';

  const variantClasses =
    variant === 'disabled'
      ? 'bg-[#bce8b6] border border-[#bce8b6] text-[#4f5a52] cursor-not-allowed'
      : variant === 'primary'
      ? 'bg-[#1b7a10] border border-[#1b7a10] text-white hover:bg-[#166b0d] cursor-pointer'
      : 'bg-white border border-[#d0d5dd] text-[#010817] hover:bg-[#f9fafb] cursor-pointer';

  return (
    <button
      type="button"
      disabled={isDisabled}
      className={`inline-flex items-center justify-center gap-[8px] px-[18px] py-[10px] rounded-[12px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] font-inter font-semibold text-[16px] leading-[24px] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b7a10] ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
