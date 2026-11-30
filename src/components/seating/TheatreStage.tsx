import React from 'react'

export const TheatreStage: React.FC = () => {
  return (
    <g className="stage-group select-none pointer-events-none">
      <defs>
        {/* Stage wood gradient */}
        <linearGradient id="stageCurtainGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#451A03" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#2A1005" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#120A05" stopOpacity="0.4" />
        </linearGradient>

        {/* Golden Stage Beam Spotlight */}
        <radialGradient id="stageSpotlightBeam" cx="50%" cy="0%" r="90%">
          <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.35" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.12" />
          <stop offset="85%" stopColor="#78350F" stopOpacity="0.02" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>

        {/* Glow filter for stage lights */}
        <filter id="footlightGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Radiant Cone Spotlight from Stage down to Orchestra */}
      <path
        d="M 320 60 L 150 420 L 850 420 L 680 60 Z"
        fill="url(#stageSpotlightBeam)"
        opacity="0.45"
      />

      {/* Acoustic radiating arcs */}
      <path
        d="M 280 90 A 240 60 0 0 0 720 90"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="1"
        strokeDasharray="4 6"
        opacity="0.25"
      />
      <path
        d="M 220 120 A 300 70 0 0 0 780 120"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="1"
        strokeDasharray="6 8"
        opacity="0.15"
      />

      {/* Main Curved Stage Platform Apron */}
      <path
        d="M 280 20 Q 500 0 720 20 L 750 65 Q 500 85 250 65 Z"
        fill="url(#stageCurtainGradient)"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />

      {/* Golden Stage Footlights */}
      {[270, 310, 350, 390, 430, 470, 500, 530, 570, 610, 650, 690, 730].map((cx, idx) => {
        // Curve the y coordinate slightly to follow the stage arc
        const distFromCenter = Math.abs(cx - 500)
        const cy = 68 + (1 - (distFromCenter / 250) ** 2) * 12
        return (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="2.5"
            fill="#FDE68A"
            filter="url(#footlightGlow)"
            opacity="0.85"
          />
        )
      })}

      {/* Glowing STAGE Typography */}
      <text
        x="500"
        y="46"
        textAnchor="middle"
        className="font-serif-theatre text-[15px] font-bold tracking-[0.35em] fill-amber-200"
        style={{ letterSpacing: '0.35em' }}
      >
        STAGE
      </text>

      <text
        x="500"
        y="58"
        textAnchor="middle"
        className="text-[9px] uppercase tracking-[0.25em] fill-amber-400/70"
      >
        PROSCENIUM ARCH
      </text>
    </g>
  )
}
