interface AlertBannerProps {
  id?: string;
  role?: 'alert' | 'status';
  iconSrc: string;
  title: string;
  body: string;
}

export default function AlertBanner({
  id,
  role,
  iconSrc,
  title,
  body,
}: AlertBannerProps) {
  return (
    <div
      id={id}
      role={role}
      className="flex w-full items-start gap-3 rounded-[16px] border-2 border-[var(--md-sys-color-error-border)] bg-[var(--md-sys-color-error-container)] p-4"
    >
      <img
        src={iconSrc}
        alt=""
        aria-hidden="true"
        width={20}
        height={20}
        className="mt-0.5 block shrink-0"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1 text-[var(--md-sys-color-on-error-container)]">
        <p className="type-body-semibold break-words">{title}</p>
        <p className="type-body break-words">{body}</p>
      </div>
    </div>
  );
}
