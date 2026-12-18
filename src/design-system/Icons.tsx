import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

interface SvgBaseProps extends IconProps {
  size?: number;
  children: ReactNode;
}

function SvgBase({ size = 15, strokeWidth = 1.85, children, ...props }: SvgBaseProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </SvgBase>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <SvgBase strokeWidth={1.9} {...props}>
      <path d="M18 6 6 18M6 6l12 12" />
    </SvgBase>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </SvgBase>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </SvgBase>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <SvgBase size={14} strokeWidth={1.9} {...props}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </SvgBase>
  );
}

export function AlertTriangleIcon(props: IconProps) {
  return (
    <SvgBase size={16} strokeWidth={1.9} {...props}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4M12 17h.01" />
    </SvgBase>
  );
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <SvgBase size={16} strokeWidth={1.9} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" />
    </SvgBase>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <SvgBase size={16} strokeWidth={1.9} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </SvgBase>
  );
}

export function MessageQuoteIcon(props: IconProps) {
  return (
    <SvgBase size={16} {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8M8 13h5" />
    </SvgBase>
  );
}

export function InboxIcon(props: IconProps) {
  return (
    <SvgBase size={20} strokeWidth={1.75} {...props}>
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </SvgBase>
  );
}

export function SparklesIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" />
    </SvgBase>
  );
}
