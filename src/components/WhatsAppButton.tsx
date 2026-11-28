import { MessageCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { buildWhatsAppUrl } from '../utils/contact';

type WhatsAppButtonVariant = 'primary' | 'secondary' | 'light' | 'inverse';
type WhatsAppButtonSize = 'sm' | 'md' | 'lg';

interface WhatsAppButtonProps {
  message: string;
  children: ReactNode;
  variant?: WhatsAppButtonVariant;
  size?: WhatsAppButtonSize;
  className?: string;
  ariaLabel?: string;
}

const variantClasses: Record<WhatsAppButtonVariant, string> = {
  primary:
    'bg-brand-dark text-white shadow-brand hover:bg-brand-deep',
  secondary:
    'border border-line bg-surface text-ink hover:border-brand/30 hover:bg-brand-soft',
  light: 'bg-surface text-ink shadow-sm hover:bg-brand-soft',
  inverse:
    'border border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10',
};

const sizeClasses: Record<WhatsAppButtonSize, string> = {
  sm: 'min-h-11 px-4 py-2 text-xs',
  md: 'min-h-12 px-5 py-3 text-sm',
  lg: 'min-h-[3.25rem] px-5 py-3.5 text-[13px] min-[380px]:text-sm sm:px-6 sm:text-[15px]',
};

export function WhatsAppButton({
  message,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ariaLabel,
}: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[-0.01em] transition-all duration-200 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      <MessageCircle
        className="size-4 shrink-0 transition-transform duration-200 group-hover:-rotate-6"
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>{children}</span>
    </a>
  );
}
