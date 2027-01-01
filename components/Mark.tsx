import { useId } from "react";

/** The UA logo: an open ring for the U with the A inside. */
export function Mark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}u`} gradientUnits="userSpaceOnUse" x1="30" y1="20" x2="170" y2="180">
          <stop stopColor="#E9DDF2" /><stop offset="1" stopColor="#A98BB8" />
        </linearGradient>
        <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="30" y1="20" x2="170" y2="180">
          <stop stopColor="#F0D9A8" /><stop offset="1" stopColor="#C7A46A" />
        </linearGradient>
        <clipPath id={`${id}c`}><path d="M0 0H200V146H0Z" /></clipPath>
      </defs>
      <path className="mark-ring" d="M55 36.5A78 78 0 1 0 145 36.5" stroke={`url(#${id}u)`} strokeWidth="16" strokeLinecap="round" />
      <g className="mark-a" clipPath={`url(#${id}c)`} stroke={`url(#${id}g)`}>
        <path d="M57 160 100 34 143 160" strokeWidth="17" strokeMiterlimit="8" />
        <path d="M74 118H126" strokeWidth="12" />
      </g>
    </svg>
  );
}
