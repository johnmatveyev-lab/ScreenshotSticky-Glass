type StickyLogoProps = {
  size?: number;
};

export function StickyLogo({ size = 24 }: StickyLogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect width="32" height="32" rx="8" fill="#0F0F0F" />
      <path
        d="M10 9.5h9.2c1.4 0 2.5 1.1 2.5 2.5v8.8c0 .7-.4 1.3-1 1.6l-4.2 2.1c-.5.25-1.1.2-1.5-.15l-5.3-4.6c-.45-.4-.7-.95-.7-1.55V12c0-1.4 1.1-2.5 2.5-2.5Z"
        fill="white"
        fillOpacity="0.95"
      />
    </svg>
  );
}
