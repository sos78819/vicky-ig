// Camera aperture blade: outer 120° arc then bezier back to inner circle
const BLADE = 'M 0,-35 A 35,35 0 0,1 30.3,17.5 Q 6,4 0,-10 Z';
const ROTATIONS = [0, 60, 120, 180, 240, 300];

// 4-pointed sparkle at (65, 11)
const SPARKLE =
  'M 65,2 L 67.5,8.5 L 74,11 L 67.5,13.5 L 65,20 L 62.5,13.5 L 56,11 L 62.5,8.5 Z';

export default function LumigramLogo({ height = 36, color = '#262626' }) {
  return (
    <svg
      viewBox="0 0 340 80"
      height={height}
      style={{ display: 'block', width: 'auto' }}
      aria-label="lumigram"
    >
      {/* Outer ring */}
      <circle cx="40" cy="40" r="36" fill="none" stroke={color} strokeWidth="3.5" />

      {/* Shutter blades */}
      <g transform="translate(40,40)" fill={color}>
        {ROTATIONS.map(a => (
          <path key={a} d={BLADE} transform={`rotate(${a})`} />
        ))}
        {/* Mask center opening */}
        <circle r="10" fill="white" />
      </g>

      {/* Sparkle */}
      <path d={SPARKLE} fill={color} />

      {/* Wordmark */}
      <text
        x="90"
        y="56"
        fontFamily="Nunito, 'Noto Sans TC', sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="44"
        fill={color}
        letterSpacing="-0.5"
      >
        lumigram
      </text>
    </svg>
  );
}
