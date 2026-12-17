interface TeolarMarkProps {
  size?: number;
  className?: string;
}

/**
 * Vector interpretation of the TEOLAR semicircle horizon mark.
 */
export function TeolarMark({ size = 28, className }: TeolarMarkProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.56)}
      viewBox="0 0 64 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 34C4 18.536 16.536 6 32 6C47.464 6 60 18.536 60 34H4Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path
        d="M8 34C8 20.745 18.745 10 32 10C40.5 10 47.9 14.4 52.1 21.1C47.2 26.8 39.8 30.2 31.5 30.2C22.8 30.2 14.8 32 8 34Z"
        fill="currentColor"
      />
      <circle cx="44" cy="14" r="1.4" fill="currentColor" />
      <circle cx="49" cy="17" r="1.2" fill="currentColor" />
      <circle cx="52" cy="22" r="1.3" fill="currentColor" />
      <circle cx="38" cy="11" r="1.1" fill="currentColor" />
      <circle cx="24" cy="11.5" r="1.1" fill="currentColor" />
      <circle cx="17" cy="15" r="1.2" fill="currentColor" />
      <line
        x1="2"
        y1="34"
        x2="62"
        y2="34"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
