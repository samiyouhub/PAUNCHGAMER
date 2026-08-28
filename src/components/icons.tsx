/* Icônes SVG dessinées pour PunchGamer — trait 1.8, currentColor */

interface IconProps {
  className?: string;
}

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Logo({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="6" fill="#0D0F17" stroke="#2B3049" />
      <path d="M8 24L15 8h4L12 24z" fill="#FF3366" />
      <path d="M18 24L25 8h3L21 24z" fill="#00D2FF" />
    </svg>
  );
}

export function IconSearch({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" />
    </svg>
  );
}

export function IconMenu({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M3 6.5h18M3 12h13M3 17.5h18" />
    </svg>
  );
}

export function IconClose({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
    </svg>
  );
}

export function IconChevronL({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M14.5 5.5L8 12l6.5 6.5" />
    </svg>
  );
}

export function IconChevronR({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M9.5 5.5L16 12l-6.5 6.5" />
    </svg>
  );
}

export function IconArrowUpRight({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function IconArrowUp({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />
    </svg>
  );
}

export function IconClock({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function IconFlame({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M12 3c1 3-3 4.5-3 8a3.5 3.5 0 007 0c0-1.2-.5-2.2-1-3 2.5 1.2 4 3.6 4 6.5A7 7 0 015 14.5C5 9 12 7.5 12 3z" />
    </svg>
  );
}

export function IconChip({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
      <rect x="10" y="10" width="4" height="4" />
      <path d="M9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3" />
    </svg>
  );
}

export function IconTrophy({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M7 4h10v5a5 5 0 01-10 0V4z" />
      <path d="M7 5.5H4V7a3.5 3.5 0 003.5 3.5M17 5.5H20V7a3.5 3.5 0 01-3.5 3.5" />
      <path d="M12 14v3M8.5 21h7M10 17.5h4l.8 3.5H9.2z" />
    </svg>
  );
}

export function IconBook({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 016.5 3H20v15.5H6.5A2.5 2.5 0 004 21z" />
      <path d="M4 18.5A2.5 2.5 0 016.5 16H20M8.5 7.5h7M8.5 11h5" />
    </svg>
  );
}

export function IconGamepad({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M6.8 7h10.4a4.8 4.8 0 014.7 5.6l-.6 3.6a2.4 2.4 0 01-4.2 1L15.5 15h-7l-1.6 2.2a2.4 2.4 0 01-4.2-1l-.6-3.6A4.8 4.8 0 016.8 7z" />
      <path d="M8 10v3M6.5 11.5h3M15.5 10.5h.01M17.5 12.5h.01" strokeWidth="2.2" />
    </svg>
  );
}

export function IconMonitor({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="12" rx="1.5" />
      <path d="M9 20.5h6M12 16.5v4M7 8.5l3 3-1.5 1.5L12 16.5" />
    </svg>
  );
}

export function IconCheck({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M4.5 12.5l5 5L19.5 7" />
    </svg>
  );
}

export function IconCross({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  );
}

export function IconQuote({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M5 5.5h5.5v5.5H7.8c0 2.5 1 4 3.7 4.6v3C6.2 17.9 4 14.9 4 10.2V5.5h1zm8.5 0H19v5.5h-2.7c0 2.5 1 4 3.7 4.6v3c-5.3-.7-7.5-3.7-7.5-8.4V5.5h1z" />
    </svg>
  );
}

export function IconUsers({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c.5-3.5 2.8-5.5 6-5.5s5.5 2 6 5.5M15.5 4.9a3.5 3.5 0 010 6.2M17.5 14.9c2 .7 3.2 2.5 3.5 5.1" />
    </svg>
  );
}

export function IconShield({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M12 3l7.5 3v5.5c0 4.7-3.2 7.8-7.5 9.5-4.3-1.7-7.5-4.8-7.5-9.5V6z" />
      <path d="M8.8 12l2.2 2.2 4.2-4.4" />
    </svg>
  );
}

export function IconWrench({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M14.5 6.5a4 4 0 015.4 3.7 4 4 0 01-1.3 3L9 21.5a2.1 2.1 0 01-3-3l8.3-8.6a4 4 0 01.2-3.4z" />
      <path d="M5.5 5.5l3 3M17 17l2 2" />
    </svg>
  );
}

export function IconTarget({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function IconBolt({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <path d="M13 2.5L4.5 13.5H11l-1 8L18.5 10H12z" />
    </svg>
  );
}

export function IconCalendar({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </svg>
  );
}

/* ---------- réseaux sociaux ---------- */

export function SocialX({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.7 3H21l-7.2 8.3L22.2 21h-6.6l-5.2-6.1L4.5 21H1.2l7.7-8.9L1.8 3h6.8l4.7 5.6zm-1.2 16h1.8L7.7 4.9H5.8z" />
    </svg>
  );
}

export function SocialYT({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12c0 1.6.1 3.2.4 4.8a2.5 2.5 0 001.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8zM10 15.2V8.8L15.5 12z" />
    </svg>
  );
}

export function SocialTwitch({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4.3 2L2.5 5.7v14.6h5V22h2.7l1.8-1.8h4.1l4.4-4.4V2zm14.9 12l-2.6 2.6h-4.9L9.9 18.4v-1.8H5.7V3.9h13.5zM15.5 6.5h1.8v5.5h-1.8zm-4.6 0h1.8v5.5h-1.8z" />
    </svg>
  );
}

export function SocialDiscord({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19.3 5.3A16.9 16.9 0 0015.1 4l-.5 1a15.6 15.6 0 00-5.2 0L8.9 4a16.9 16.9 0 00-4.2 1.3C2 9.4 1.3 13.3 1.6 17.2A17 17 0 006.8 20l1.1-1.8a11 11 0 01-1.8-.9l.4-.3a12 12 0 0010.9 0l.4.3c-.5.4-1.1.7-1.8.9L17.2 20a17 17 0 005.2-2.8c.4-4.5-.7-8.4-3.1-11.9zM8.7 14.8c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z" />
    </svg>
  );
}
