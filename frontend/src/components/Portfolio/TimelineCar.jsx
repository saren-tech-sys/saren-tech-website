export default function TimelineCar({ carRef, isGlowing }) {
  return (
    <div
      ref={carRef}
      className={`saren-timeline-car${isGlowing ? ' is-glowing' : ''}`}
    >
      <svg viewBox="0 0 32 46" fill="none">
        {/* Headlight Beams */}
        <path
          className="car-beam"
          d="M8 38 L4 46 L13 46 L11 38 Z"
          fill="rgba(0, 229, 255, 0.28)"
        />
        <path
          className="car-beam"
          d="M21 38 L19 46 L28 46 L24 38 Z"
          fill="rgba(0, 229, 255, 0.28)"
        />
        {/* 4 Stealth Robotic Wheels */}
        <rect
          x="1.5"
          y="8"
          width="4.5"
          height="9"
          rx="1.5"
          fill="#050608"
          stroke="#475569"
          strokeWidth="1"
        />
        <rect
          x="26"
          y="8"
          width="4.5"
          height="9"
          rx="1.5"
          fill="#050608"
          stroke="#475569"
          strokeWidth="1"
        />
        <rect
          x="1.5"
          y="24"
          width="4.5"
          height="9"
          rx="1.5"
          fill="#050608"
          stroke="#475569"
          strokeWidth="1"
        />
        <rect
          x="26"
          y="24"
          width="4.5"
          height="9"
          rx="1.5"
          fill="#050608"
          stroke="#475569"
          strokeWidth="1"
        />
        {/* Matte Obsidian Chassis */}
        <rect
          x="6"
          y="4"
          width="20"
          height="34"
          rx="6"
          fill="#090a0d"
          stroke="#334155"
          strokeWidth="1.5"
        />
        {/* Armored Hood Accent */}
        <path d="M10 8 H22 L20 15 H12 Z" fill="#161922" />
        {/* Cyan Sensor Canopy */}
        <rect
          x="9"
          y="17"
          width="14"
          height="10"
          rx="3"
          fill="#0b1220"
          stroke="#00e5ff"
          strokeWidth="1.3"
        />
        {/* Blinking Orange Indicator Core */}
        <circle className="car-indicator" cx="16" cy="11.5" r="2.6" fill="#ff5a00" />
        {/* Twin Blinking Headlights */}
        <rect
          className="car-headlight"
          x="8"
          y="35.5"
          width="4.5"
          height="2.2"
          rx="1"
          fill="#00e5ff"
        />
        <rect
          className="car-headlight"
          x="19.5"
          y="35.5"
          width="4.5"
          height="2.2"
          rx="1"
          fill="#00e5ff"
        />
      </svg>
    </div>
  );
}
