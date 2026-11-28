interface ToothMarkProps {
  className?: string;
}

export function ToothMark({ className }: ToothMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 5.2c-1.5-1.3-4.2-1.3-5.8.4-1.8 1.9-1 4.7-.2 7.1.4 1.3.7 2.8.9 4.1.2 1.4.5 3.2 1.6 3.2 1 0 1.2-2.1 1.5-3.5.3-1.2.7-2.1 2-2.1s1.7.9 2 2.1c.3 1.4.5 3.5 1.5 3.5 1.1 0 1.4-1.8 1.6-3.2.2-1.3.5-2.8.9-4.1.8-2.4 1.6-5.2-.2-7.1-1.6-1.7-4.3-1.7-5.8-.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.7" cy="5.7" r="1" fill="currentColor" />
    </svg>
  );
}
