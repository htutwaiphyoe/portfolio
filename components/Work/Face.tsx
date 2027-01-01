/** A simple smiling profile picture. */
export default function Face({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="20" fill={color} />
      <path
        d="M14 15.5v2.5M26 15.5v2.5M12.5 24.5c3.5 5 11.5 5 15 0"
        fill="none"
        stroke="#010101"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
