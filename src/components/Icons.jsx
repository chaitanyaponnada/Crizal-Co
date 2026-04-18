import React from 'react';

const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function CodeIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M8 9l-4 3 4 3" />
      <path d="M16 9l4 3-4 3" />
      <path d="M14 7l-4 10" />
    </svg>
  );
}

export function CloudIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M7 18h9a4 4 0 0 0 0-8 5 5 0 0 0-9.6-1.4A3.5 3.5 0 0 0 7 18Z" />
    </svg>
  );
}

export function ContentIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <rect x="4" y="5" width="16" height="14" rx="3" />
      <path d="M8 10h8" />
      <path d="M8 14h6" />
    </svg>
  );
}

export function SparkIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M12 2l1.8 5.6L19 9.5l-5.2 1.9L12 17l-1.8-5.6L5 9.5l5.2-1.9L12 2Z" />
    </svg>
  );
}

export function LightningIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M13 2L5 13h6l-1 9 9-12h-6l0-8Z" />
    </svg>
  );
}

export function TargetIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function DeviceIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <rect x="4" y="5" width="16" height="14" rx="3" />
      <path d="M8 17h8" />
      <path d="M12 17v-3" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function SunIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M4.93 4.93l1.41 1.41" />
      <path d="M17.66 17.66l1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M4.93 19.07l1.41-1.41" />
      <path d="M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

export function MoonIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M20 14.5A7.5 7.5 0 1 1 9.5 4 6 6 0 0 0 20 14.5Z" />
    </svg>
  );
}
