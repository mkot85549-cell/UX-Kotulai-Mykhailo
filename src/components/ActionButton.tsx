import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'surface' | 'subtle';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  iconSrc?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'md3-btn-elevated min-h-[54px] rounded-[14px] border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)] active:bg-[var(--md-sys-color-primary-active)] type-body-semibold',
  secondary:
    'min-h-[50px] rounded-[14px] border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] hover:bg-[var(--md-sys-color-secondary-container-hover)] active:bg-[#cbd4e1] type-body-semibold',
  surface:
    'min-h-[48px] rounded-[12px] border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] text-[var(--md-sys-color-on-surface)] hover:border-[var(--md-sys-color-outline)] hover:bg-[var(--md-sys-color-surface-container-high)] active:bg-[#d5dde8] type-body',
  subtle:
    'min-h-[48px] rounded-[12px] border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)] active:bg-[#d5dde8] type-body',
};

export default function ActionButton({
  variant = 'primary',
  iconSrc,
  className = '',
  type = 'button',
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex w-full cursor-pointer items-center justify-center gap-2.5 border border-solid px-5 py-3 text-center transition-all active:scale-[0.985] ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {iconSrc && (
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          className="block shrink-0"
        />
      )}
      <span className="break-words">{children}</span>
    </button>
  );
}
