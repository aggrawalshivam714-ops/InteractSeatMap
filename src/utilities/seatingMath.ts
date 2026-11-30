/**
 * Helper to calculate polar coordinates for curved theatre rows
 * @param centerX Center X of stage arc
 * @param centerY Center Y of stage arc
 * @param radius Distance from stage center
 * @param angleRad Angle in radians (0 is center straight down, negative left, positive right)
 */
export function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleRad: number
): { x: number; y: number } {
  return {
    x: centerX + radius * Math.sin(angleRad),
    y: centerY + radius * Math.cos(angleRad),
  }
}

/**
 * Calculates distance from stage front center (0, 100) to gauge acoustic intimacy
 */
export function calculateDistanceFromStage(x: number, y: number, stageY = 100): number {
  const stageCenterX = 500
  return Math.round(Math.hypot(x - stageCenterX, y - stageY))
}

/**
 * Bounds checking helper for SVG zoom/pan viewport
 */
export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(val, max))
}
