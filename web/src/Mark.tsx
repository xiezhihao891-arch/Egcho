/** In-app / wordmark mark: a geometric pin with echo rings. */
export function Mark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="9" fill="#FF4E1A" />
      <path
        d="M16 7.2c-3.2 0-5.8 2.55-5.8 5.7 0 3.95 5.8 11.2 5.8 11.2s5.8-7.25 5.8-11.2c0-3.15-2.6-5.7-5.8-5.7Z"
        fill="#FFF8F3"
      />
      <circle cx="16" cy="12.6" r="2.15" fill="#FF4E1A" />
    </svg>
  );
}
