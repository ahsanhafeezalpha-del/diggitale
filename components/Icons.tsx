import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function BrandMark(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <defs>
        <clipPath id="gclip">
          <circle cx="20" cy="20" r="18.2" />
        </clipPath>
      </defs>
      <circle cx="20" cy="20" r="18.4" stroke="#0d1b30" strokeWidth="1.1" />
      <g
        clipPath="url(#gclip)"
        stroke="#0d1b30"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13.2 4.6c3-.9 6.2-1 9.2-.1" strokeWidth="1.7" />
        <path
          d="M5.6 9.2c3.8-1.9 8-2.4 11.7-1.2 2.5.8 4.3 2.1 6.6 2.3 2 .2 4.2-.4 6.4-1.5"
          strokeWidth="2.3"
        />
        <path
          d="M2.6 13.9c4.4-2.4 9.4-3 13.6-1.5 2.4.9 4.1 2.3 6.4 2.4 2.3.1 4.7-1 7.1-2.4 1.6-.9 3.4-1.4 5.3-1.4"
          strokeWidth="2.7"
        />
        <path
          d="M1.6 18.7c4.8-2.7 10.1-3.2 14.4-1.6 1.8.7 3.2 1.6 4.7 2.1-1.7 1.3-3.4 2.2-5.1 2.6 2.9.5 5.9-.1 8.8-1.5 1.5-.7 2.9-1.6 4.4-2.3 1.9-.9 3.9-1.3 5.9-1.1"
          strokeWidth="2.9"
        />
        <path
          d="M1.9 24.1c4.5-2.4 9.6-3 13.9-1.6 2.3.7 4 1.9 6.2 2 2.4.1 5-.9 7.5-2.3 1.6-.9 3.3-1.4 5-1.4"
          strokeWidth="2.8"
        />
        <path
          d="M3.7 28.8c4.1-2 8.7-2.5 12.6-1.3 2.2.7 3.8 1.8 5.9 1.8 2.3.1 4.8-.8 7.1-2.1 1.2-.7 2.5-1.1 3.8-1.2"
          strokeWidth="2.4"
        />
        <path
          d="M7.6 32.9c3.5-1.5 7.4-1.9 10.6-.9 1.9.6 3.3 1.4 5 1.5 1.6.1 3.3-.3 5-1.1"
          strokeWidth="1.9"
        />
        <path d="M13.6 35.8c2.8-.9 5.8-1 8.6-.2" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 21" fill="none" aria-hidden="true" {...props}>
      <path
        d="M2 8.4 10 2l8 6.4V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"
        stroke="#202940"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GridIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <rect x="1" y="1" width="7.4" height="7.4" rx="1.7" stroke="#202940" strokeWidth="1.7" />
      <rect x="11.6" y="1" width="7.4" height="7.4" rx="1.7" stroke="#202940" strokeWidth="1.7" />
      <rect x="1" y="11.6" width="7.4" height="7.4" rx="1.7" stroke="#202940" strokeWidth="1.7" />
      <rect x="11.6" y="11.6" width="7.4" height="7.4" rx="1.7" stroke="#202940" strokeWidth="1.7" />
    </svg>
  );
}

export function ChevronIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" {...props}>
      <path
        d="m6.6 3.6 6 5.4-6 5.4"
        stroke="#fff"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CodeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="m9 7-5 5 5 5M15 7l5 5-5 5"
        stroke="#101c33"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MobileIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="7" y="2.5" width="10" height="19" rx="2.4" stroke="#101c33" strokeWidth="1.6" />
      <path d="M10.6 5.2h2.8" stroke="#101c33" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="19" r="0.9" fill="#101c33" />
    </svg>
  );
}

export function PenIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 20h4L19 9a2.4 2.4 0 0 0-3.4-3.4L4.6 16.6z"
        stroke="#101c33"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="m14.4 7.2 3.4 3.4" stroke="#101c33" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="10.8" cy="10.8" r="6.6" stroke="#101c33" strokeWidth="1.6" />
      <path d="m16 16 4.2 4.2" stroke="#101c33" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function FoodIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="#101c33" strokeWidth="1.6" />
      <path d="M8.4 7.4v3.8a1.8 1.8 0 0 0 3.6 0V7.4M10.2 11.2v5.4" stroke="#101c33" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16.2 7.4v9.2" stroke="#101c33" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BuildingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4.6 20.5V6.2l7.4-3 7.4 3v14.3z" stroke="#101c33" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 9.4h1.6M13.4 9.4H15M9 13h1.6M13.4 13H15M9 16.6h1.6M13.4 16.6H15" stroke="#101c33" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4.8 8.2h14.4l-1 11.3H5.8z" stroke="#101c33" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8.7 9V6.8a3.3 3.3 0 0 1 6.6 0V9" stroke="#101c33" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="8.4" r="3.6" stroke="#101c33" strokeWidth="1.6" />
      <path d="M5 20.2c.8-3.6 3.5-5.6 7-5.6s6.2 2 7 5.6" stroke="#101c33" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function BookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.5 5.2c2.6-.8 5.2-.6 7.5.8 2.3-1.4 4.9-1.6 7.5-.8v13.2c-2.6-.8-5.2-.6-7.5.8-2.3-1.4-4.9-1.6-7.5-.8z"
        stroke="#101c33"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M12 6v13" stroke="#101c33" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function VideoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="2.8" y="5.5" width="14" height="13" rx="2.4" stroke="#101c33" strokeWidth="1.6" />
      <path d="m16.8 10.5 4.4-2.6v8.2l-4.4-2.6z" stroke="#101c33" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 5.5h16v11H9.5L5 20.2v-3.7H4z"
        stroke="#101c33"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M8 10h8M8 13h5" stroke="#101c33" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.6 15.5 6.4 9.4a2 2 0 0 1 1.9-1.4h7.4a2 2 0 0 1 1.9 1.4l1.8 6.1z"
        stroke="#101c33"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M4 15.5h16" stroke="#101c33" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M5.5 15.5v2.2a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-2.2M16.3 15.5v2.2a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-2.2"
        stroke="#101c33"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 20s-8-4.8-8-10.2a4.6 4.6 0 0 1 8-3.2 4.6 4.6 0 0 1 8 3.2C20 15.2 12 20 12 20z"
        stroke="#101c33"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M12 9.4v4.2M9.9 11.5h4.2" stroke="#101c33" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function GameIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.5 8h9a4.2 4.2 0 0 1 4 3l.8 3.5a2.6 2.6 0 0 1-4.3 2.5L15.8 15.5H8.2l-1.2 1.5a2.6 2.6 0 0 1-4.3-2.5L3.5 11a4.2 4.2 0 0 1 4-3z"
        stroke="#101c33"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M7.8 11.5v3M6.3 13h3" stroke="#101c33" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="11.8" r="0.9" fill="#101c33" />
      <circle cx="18" cy="14" r="0.9" fill="#101c33" />
    </svg>
  );
}

export function MicIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="9" y="3" width="6" height="11" rx="3" stroke="#101c33" strokeWidth="1.6" />
      <path d="M5.8 11.4a6.2 6.2 0 0 0 12.4 0M12 17.6V21M9.4 21h5.2" stroke="#101c33" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" {...props}>
      <path
        d="m6.6 3.6 6 5.4-6 5.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 13 14" fill="none" aria-hidden="true" {...props}>
      <path d="M1.4 1.3 11.6 7 1.4 12.7z" fill="#0b1526" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 30 39" fill="none" aria-hidden="true" {...props}>
      <path
        d="M15 1.2 1.6 6.6v13.1c0 6.6 5.1 12.6 13.4 17.9 8.3-5.3 13.4-11.3 13.4-17.9V6.6z"
        stroke="#101c33"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M2.1 18.9c4.6-1.1 8.9-1.6 12.9-1.6s8.3.5 12.9 1.6"
        stroke="#101c33"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="10.5" stroke="#4A78B0" strokeWidth="1.5" />
      <path
        d="m7.5 12.3 3 3 6-6.6"
        stroke="#4A78B0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2.5 13.9 9l6.6 1.9-6.6 1.9L12 19.4 10.1 12.8 3.5 10.9 10.1 9z"
        stroke="#101c33"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M18.6 3v3.4M16.9 4.7h3.4" stroke="#101c33" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CloudIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.3 18.5h10a4.2 4.2 0 0 0 .5-8.4 5.9 5.9 0 0 0-11.3-1.2 4.8 4.8 0 0 0 .8 9.6z"
        stroke="#101c33"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="4.6" y="10.4" width="14.8" height="10" rx="2.4" stroke="#101c33" strokeWidth="1.6" />
      <path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6" stroke="#101c33" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="15.4" r="1.3" fill="#101c33" />
    </svg>
  );
}

export function PulseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M2.5 12.5h4l2.2-5 3.4 10 2.7-7 2 3h4.7"
        stroke="#101c33"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
