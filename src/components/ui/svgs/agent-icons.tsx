import type { SVGProps } from "react";

export function AntigravityIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="agy-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="55%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#34A853" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#agy-grad)" />
      <path
        d="M12 6.2L17.2 17.5H14.8L13.6 14.8H10.4L9.2 17.5H6.8L12 6.2ZM12 9.6L11.1 12.6H12.9L12 9.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function CodexIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#111827" />
      <path
        d="M7.5 9.2L10.8 12L7.5 14.8"
        stroke="#10B981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 15H16.5"
        stroke="#F8FAFC"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PiIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#0F6E56" />
      <path
        d="M6.8 8.5H17.2M10 8.5V15.8C10 16.4 9.5 16.8 8.9 16.8M14.3 8.5V14.9C14.3 15.9 15 16.6 16 16.6C16.5 16.6 16.9 16.4 17.2 16.1"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function T3CodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#0284C7" />
      <path
        d="M6.2 8.5H11.6M8.9 8.5V16"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M13.3 8.7H16.6C17.4 8.7 17.9 9.2 17.9 9.9C17.9 10.6 17.4 11.2 16.5 11.4L15.1 11.7L16.7 12C17.6 12.2 18.1 12.8 18.1 13.7C18.1 14.9 17.2 15.7 15.9 15.7H13.3"
        stroke="#E0F2FE"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OrcaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#1E293B" />
      <path
        d="M6 15.5C8.5 15.5 9.8 11.2 12.4 7.5C13.6 10.2 14.3 12.4 15.4 13.6C16.2 14.5 17.1 15 18.2 15.2C16.5 16.4 14.2 17 11.6 17C9.3 17 7.3 16.4 6 15.5Z"
        fill="#38BDF8"
      />
      <circle cx="15.2" cy="10.2" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}
