// ─────────────────────────────────────────────────────────────────────────────
// SvgStage — Parametric Theatre Stage SVG Component
// Supports Proscenium Arch and Thrust stage configurations.
// ─────────────────────────────────────────────────────────────────────────────

import { memo } from 'react'
import type { VenueStageDimensions } from '@/types/venue'

export interface SvgStageProps {
  stage: VenueStageDimensions
  svgWidth: number
}

export const SvgStage = memo<SvgStageProps>(({ stage, svgWidth }) => {
  const isThrust = stage.stageType === 'thrust'
  const centerX = svgWidth / 2
  const stageTop = 20
  const stageHeight = isThrust ? 95 : 65
  const stageWidth = Math.min(svgWidth * 0.52, 540)
  const halfW = stageWidth / 2

  // Footlights count and distribution along the apron
  const footlightCount = 13
  const footlights = Array.from({ length: footlightCount }, (_, i) => {
    const t = i / (footlightCount - 1) // 0 to 1
    const x = centerX - halfW * 0.85 + t * (halfW * 1.7)
    // Curvature displacement for apron curve
    const distRatio = Math.abs(t - 0.5) * 2 // 0 at center, 1 at ends
    const yDisplacement = (1 - distRatio ** 2) * (isThrust ? 24 : 14)
    const y = stageTop + stageHeight + yDisplacement
    return { x, y }
  })

  return (
    <g className="stage-group select-none pointer-events-none">
      <defs>
        {/* Stage Wood & Velvet Gradient */}
        <linearGradient id="theatreStageGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2E1305" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#1C0B03" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0B0502" stopOpacity="0.6" />
        </linearGradient>

        {/* Golden Stage Beam Spotlight */}
        <radialGradient id="stageSpotlightCone" cx="50%" cy="0%" r="90%">
          <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.3" />
          <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.1" />
          <stop offset="85%" stopColor="#78350F" stopOpacity="0.02" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>

        {/* Footlight Glow Filter */}
        <filter id="theatreFootlightGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Radiant Cone Spotlight from Stage onto Stalls */}
      <path
        d={`M ${centerX - halfW * 0.6} ${stageTop + 30} L ${centerX - svgWidth * 0.38} ${stageTop + 360} L ${centerX + svgWidth * 0.38} ${stageTop + 360} L ${centerX + halfW * 0.6} ${stageTop + 30} Z`}
        fill="url(#stageSpotlightCone)"
        opacity="0.4"
      />

      {/* Acoustic radiating soundwaves from proscenium */}
      <path
        d={`M ${centerX - halfW * 0.8} ${stageTop + 75} A ${halfW} 65 0 0 0 ${centerX + halfW * 0.8} ${stageTop + 75}`}
        fill="none"
        stroke="#F59E0B"
        strokeWidth="1"
        strokeDasharray="4 6"
        opacity="0.25"
      />
      <path
        d={`M ${centerX - halfW} ${stageTop + 105} A ${halfW * 1.2} 85 0 0 0 ${centerX + halfW} ${stageTop + 105}`}
        fill="none"
        stroke="#F59E0B"
        strokeWidth="1"
        strokeDasharray="6 8"
        opacity="0.15"
      />

      {/* Stage Apron / Platform */}
      {isThrust ? (
        // Thrust Stage Platform: Center tongue projecting into the auditorium
        <path
          d={`
            M ${centerX - halfW} ${stageTop + 10}
            Q ${centerX} ${stageTop} ${centerX + halfW} ${stageTop + 10}
            L ${centerX + halfW * 0.55} ${stageTop + stageHeight * 0.55}
            L ${centerX + halfW * 0.45} ${stageTop + stageHeight + 15}
            Q ${centerX} ${stageTop + stageHeight + 25} ${centerX - halfW * 0.45} ${stageTop + stageHeight + 15}
            L ${centerX - halfW * 0.55} ${stageTop + stageHeight * 0.55}
            Z
          `}
          fill="url(#theatreStageGradient)"
          stroke="#F59E0B"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
      ) : (
        // Proscenium Curved Apron
        <path
          d={`
            M ${centerX - halfW} ${stageTop + 15}
            Q ${centerX} ${stageTop} ${centerX + halfW} ${stageTop + 15}
            L ${centerX + halfW * 0.9} ${stageTop + stageHeight}
            Q ${centerX} ${stageTop + stageHeight + 20} ${centerX - halfW * 0.9} ${stageTop + stageHeight}
            Z
          `}
          fill="url(#theatreStageGradient)"
          stroke="#F59E0B"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
      )}

      {/* Proscenium Arch subtle backdrop line */}
      <line
        x1={centerX - halfW * 0.85}
        y1={stageTop + 22}
        x2={centerX + halfW * 0.85}
        y2={stageTop + 22}
        stroke="#FCD34D"
        strokeWidth="0.8"
        strokeOpacity="0.4"
      />

      {/* Glowing Footlight Bulbs */}
      {footlights.map((fl, i) => (
        <circle
          key={i}
          cx={fl.x}
          cy={fl.y}
          r="2.2"
          fill="#FDE68A"
          filter="url(#theatreFootlightGlow)"
          opacity="0.9"
        />
      ))}

      {/* Stage Title and Subtitle */}
      <text
        x={centerX}
        y={stageTop + 36}
        textAnchor="middle"
        className="font-serif-theatre text-[15px] font-bold tracking-[0.35em] fill-amber-200"
        style={{ letterSpacing: '0.35em' }}
      >
        STAGE
      </text>

      <text
        x={centerX}
        y={stageTop + 50}
        textAnchor="middle"
        className="text-[8.5px] uppercase font-mono tracking-[0.25em] fill-amber-400/70"
        style={{ letterSpacing: '0.25em' }}
      >
        {isThrust
          ? `THRUST STAGE • ${stage.widthFt}' × ${stage.depthFt}'`
          : `PROSCENIUM ARCH • ${stage.widthFt}' × ${stage.depthFt}'`}
      </text>
    </g>
  )
})

SvgStage.displayName = 'SvgStage'
