// ─────────────────────────────────────────────────────────────────────────────
// useMapCamera — Smooth SVG viewBox Camera Controller
// Supports mouse-wheel zoom-to-cursor, click-and-drag pan, multi-touch pinch,
// smooth rAF transitions for controls, and boundary clamping.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useRef, useCallback, useEffect } from 'react'

export interface CameraState {
  x: number
  y: number
  zoom: number
}

export interface UseMapCameraOptions {
  baseWidth: number
  baseHeight: number
  minZoom?: number
  maxZoom?: number
  zoomStep?: number
  venueKey?: string
}

const DRAG_THRESHOLD_PX = 5

export function useMapCamera({
  baseWidth,
  baseHeight,
  minZoom = 0.75,
  maxZoom = 3.5,
  zoomStep = 0.35,
  venueKey,
}: UseMapCameraOptions) {
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)

  const [camera, setCamera] = useState<CameraState>({ x: 0, y: 0, zoom: 1 })
  const [isPanning, setIsPanning] = useState(false)

  // Mutable refs for 60fps animations & pointer tracking without stale closures
  const currentCamRef = useRef<CameraState>({ x: 0, y: 0, zoom: 1 })
  const targetCamRef = useRef<CameraState>({ x: 0, y: 0, zoom: 1 })
  const rafIdRef = useRef<number | null>(null)

  // Pointer & gesture tracking
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map())
  const isDraggingRef = useRef(false)
  const wasDraggingRef = useRef(false)
  const dragDistanceRef = useRef(0)
  const lastPinchDistRef = useRef<number | null>(null)
  const lastPinchMidRef = useRef<{ x: number; y: number } | null>(null)

  // Clamp zoom and camera position so the theatre never leaves the viewport
  const clampCamera = useCallback(
    (x: number, y: number, zoom: number): CameraState => {
      const clampedZoom = Math.max(minZoom, Math.min(maxZoom, zoom))
      const vbW = baseWidth / clampedZoom
      const vbH = baseHeight / clampedZoom

      let minX: number
      let maxX: number
      if (vbW < baseWidth) {
        // Zoomed in: allow panning 12% past edges so corner seats can be centered
        const marginX = baseWidth * 0.12
        minX = -marginX
        maxX = baseWidth - vbW + marginX
      } else {
        // Zoomed out: keep centered with small 8% leeway
        const centerX = (baseWidth - vbW) / 2
        const marginX = baseWidth * 0.08
        minX = centerX - marginX
        maxX = centerX + marginX
      }

      let minY: number
      let maxY: number
      if (vbH < baseHeight) {
        const marginY = baseHeight * 0.12
        minY = -marginY
        maxY = baseHeight - vbH + marginY
      } else {
        const centerY = (baseHeight - vbH) / 2
        const marginY = baseHeight * 0.08
        minY = centerY - marginY
        maxY = centerY + marginY
      }

      return {
        x: Math.max(minX, Math.min(maxX, x)),
        y: Math.max(minY, Math.min(maxY, y)),
        zoom: clampedZoom,
      }
    },
    [baseWidth, baseHeight, minZoom, maxZoom]
  )

  // Cancel any running animation frame
  const stopAnimation = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current)
      rafIdRef.current = null
    }
  }, [])

  // Smoothly animate currentCamRef toward targetCamRef
  const animateToTarget = useCallback(() => {
    stopAnimation()

    const step = () => {
      const curr = currentCamRef.current
      const target = targetCamRef.current

      const dx = target.x - curr.x
      const dy = target.y - curr.y
      const dz = target.zoom - curr.zoom

      if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25 && Math.abs(dz) < 0.002) {
        currentCamRef.current = target
        setCamera(target)
        rafIdRef.current = null
        return
      }

      const ease = 0.24
      const next: CameraState = {
        x: curr.x + dx * ease,
        y: curr.y + dy * ease,
        zoom: curr.zoom + dz * ease,
      }

      currentCamRef.current = next
      setCamera(next)
      rafIdRef.current = requestAnimationFrame(step)
    }

    rafIdRef.current = requestAnimationFrame(step)
  }, [stopAnimation])

  // Immediately set camera without animation (used for 1:1 drag/pinch)
  const setCameraImmediate = useCallback(
    (next: CameraState) => {
      stopAnimation()
      const clamped = clampCamera(next.x, next.y, next.zoom)
      currentCamRef.current = clamped
      targetCamRef.current = clamped
      setCamera(clamped)
    },
    [clampCamera, stopAnimation]
  )

  // Reset camera when venue changes
  const prevVenueKeyRef = useRef(venueKey)
  useEffect(() => {
    if (prevVenueKeyRef.current !== venueKey) {
      prevVenueKeyRef.current = venueKey
      targetCamRef.current = { x: 0, y: 0, zoom: 1 }
      animateToTarget()
    }
  }, [venueKey, animateToTarget])

  // Cleanup animation frame on unmount
  useEffect(() => {
    return () => stopAnimation()
  }, [stopAnimation])

  // Helper: compute SVG rendered metrics inside the DOM <svg> element
  const getSvgMetrics = useCallback(
    (cam: CameraState) => {
      const svgEl = svgRef.current
      if (!svgEl) return null

      const rect = svgEl.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return null

      const vbW = baseWidth / cam.zoom
      const vbH = baseHeight / cam.zoom
      const scale = Math.min(rect.width / vbW, rect.height / vbH)
      const renderedW = vbW * scale
      const renderedH = vbH * scale
      const offsetX = (rect.width - renderedW) / 2
      const offsetY = (rect.height - renderedH) / 2

      return { rect, vbW, vbH, scale, renderedW, renderedH, offsetX, offsetY }
    },
    [baseWidth, baseHeight]
  )

  // Zoom anchored at a specific screen coordinate (clientX, clientY)
  const zoomAtPoint = useCallback(
    (newZoom: number, clientX: number, clientY: number, animate = true) => {
      const refCam = animate ? targetCamRef.current : currentCamRef.current
      const metrics = getSvgMetrics(refCam)

      const clampedZoom = Math.max(minZoom, Math.min(maxZoom, newZoom))

      if (!metrics) {
        const nextVbW = baseWidth / clampedZoom
        const nextVbH = baseHeight / clampedZoom
        const next = clampCamera(
          (baseWidth - nextVbW) / 2,
          (baseHeight - nextVbH) / 2,
          clampedZoom
        )
        if (animate) {
          targetCamRef.current = next
          animateToTarget()
        } else {
          setCameraImmediate(next)
        }
        return
      }

      const { rect, vbW, vbH, renderedW, renderedH, offsetX, offsetY } = metrics
      const normX = (clientX - rect.left - offsetX) / renderedW
      const normY = (clientY - rect.top - offsetY) / renderedH

      const svgPointX = refCam.x + normX * vbW
      const svgPointY = refCam.y + normY * vbH

      const newVbW = baseWidth / clampedZoom
      const newVbH = baseHeight / clampedZoom

      const newX = svgPointX - normX * newVbW
      const newY = svgPointY - normY * newVbH

      const clamped = clampCamera(newX, newY, clampedZoom)
      if (animate) {
        targetCamRef.current = clamped
        animateToTarget()
      } else {
        setCameraImmediate(clamped)
      }
    },
    [
      getSvgMetrics,
      minZoom,
      maxZoom,
      baseWidth,
      baseHeight,
      clampCamera,
      animateToTarget,
      setCameraImmediate,
    ]
  )

  // Zoom anchored at the center of the SVG viewport (for +/- buttons)
  const zoomAtCenter = useCallback(
    (nextZoom: number) => {
      const svgEl = svgRef.current
      if (svgEl) {
        const rect = svgEl.getBoundingClientRect()
        zoomAtPoint(nextZoom, rect.left + rect.width / 2, rect.top + rect.height / 2, true)
      } else {
        const clampedZoom = Math.max(minZoom, Math.min(maxZoom, nextZoom))
        const vbW = baseWidth / clampedZoom
        const vbH = baseHeight / clampedZoom
        targetCamRef.current = clampCamera((baseWidth - vbW) / 2, (baseHeight - vbH) / 2, clampedZoom)
        animateToTarget()
      }
    },
    [zoomAtPoint, minZoom, maxZoom, baseWidth, baseHeight, clampCamera, animateToTarget]
  )

  const zoomIn = useCallback(() => {
    zoomAtCenter(targetCamRef.current.zoom + zoomStep)
  }, [zoomAtCenter, zoomStep])

  const zoomOut = useCallback(() => {
    zoomAtCenter(targetCamRef.current.zoom - zoomStep)
  }, [zoomAtCenter, zoomStep])

  const resetView = useCallback(() => {
    targetCamRef.current = { x: 0, y: 0, zoom: 1 }
    animateToTarget()
  }, [animateToTarget])

  const fitToScreen = useCallback(() => {
    targetCamRef.current = { x: 0, y: 0, zoom: 1 }
    animateToTarget()
  }, [animateToTarget])

  // Attach non-passive wheel listener to prevent page scroll while zooming
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()

      // Support both standard mouse wheel and trackpad pinch (ctrlKey)
      const intensity = e.ctrlKey ? 0.01 : 0.0018
      const factor = Math.exp(-e.deltaY * intensity)
      const nextZoom = targetCamRef.current.zoom * factor

      zoomAtPoint(nextZoom, e.clientX, e.clientY, true)
    }

    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      el.removeEventListener('wheel', handleWheel)
    }
  }, [zoomAtPoint])

  // Pointer handlers for click-drag pan and 2-finger pinch-zoom
  const onPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    // Only primary mouse button or touch/pen
    if (e.pointerType === 'mouse' && e.button !== 0) return

    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (activePointersRef.current.size === 1) {
      isDraggingRef.current = true
      wasDraggingRef.current = false
      dragDistanceRef.current = 0
      lastPinchDistRef.current = null
      lastPinchMidRef.current = null
    } else if (activePointersRef.current.size === 2) {
      // Starting a 2-finger pinch
      const pts = Array.from(activePointersRef.current.values())
      const dx = pts[1].x - pts[0].x
      const dy = pts[1].y - pts[0].y
      lastPinchDistRef.current = Math.hypot(dx, dy)
      lastPinchMidRef.current = {
        x: (pts[0].x + pts[1].x) / 2,
        y: (pts[0].y + pts[1].y) / 2,
      }
      wasDraggingRef.current = true
    }
  }, [])

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const prevPt = activePointersRef.current.get(e.pointerId)
      if (!prevPt) return

      const nextPt = { x: e.clientX, y: e.clientY }
      activePointersRef.current.set(e.pointerId, nextPt)

      // 2-finger pinch & pan
      if (activePointersRef.current.size === 2) {
        const pts = Array.from(activePointersRef.current.values())
        const dx = pts[1].x - pts[0].x
        const dy = pts[1].y - pts[0].y
        const dist = Math.hypot(dx, dy)
        const mid = {
          x: (pts[0].x + pts[1].x) / 2,
          y: (pts[0].y + pts[1].y) / 2,
        }

        if (lastPinchDistRef.current && lastPinchMidRef.current) {
          const curr = currentCamRef.current
          const metrics = getSvgMetrics(curr)
          if (metrics) {
            // Apply midpoint pan
            const panDxSvg = (mid.x - lastPinchMidRef.current.x) / metrics.scale
            const panDySvg = (mid.y - lastPinchMidRef.current.y) / metrics.scale
            setCameraImmediate({
              x: curr.x - panDxSvg,
              y: curr.y - panDySvg,
              zoom: curr.zoom,
            })
          }

          // Apply pinch zoom centered at midpoint
          const ratio = dist / lastPinchDistRef.current
          if (Math.abs(ratio - 1) > 0.002) {
            zoomAtPoint(currentCamRef.current.zoom * ratio, mid.x, mid.y, false)
          }
        }

        lastPinchDistRef.current = dist
        lastPinchMidRef.current = mid
        setIsPanning(true)
        return
      }

      // 1-pointer drag pan
      if (activePointersRef.current.size === 1 && isDraggingRef.current) {
        const deltaX = nextPt.x - prevPt.x
        const deltaY = nextPt.y - prevPt.y
        dragDistanceRef.current += Math.hypot(deltaX, deltaY)

        if (dragDistanceRef.current > DRAG_THRESHOLD_PX) {
          wasDraggingRef.current = true
          setIsPanning(true)

          const curr = currentCamRef.current
          const metrics = getSvgMetrics(curr)
          if (metrics) {
            const svgDx = deltaX / metrics.scale
            const svgDy = deltaY / metrics.scale
            setCameraImmediate({
              x: curr.x - svgDx,
              y: curr.y - svgDy,
              zoom: curr.zoom,
            })
          }
        }
      }
    },
    [getSvgMetrics, setCameraImmediate, zoomAtPoint]
  )

  const handlePointerEnd = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId)

    if (activePointersRef.current.size < 2) {
      lastPinchDistRef.current = null
      lastPinchMidRef.current = null
    }

    if (activePointersRef.current.size === 0) {
      isDraggingRef.current = false
      setIsPanning(false)
      // Reset wasDraggingRef after the synchronous click event phase completes
      if (wasDraggingRef.current) {
        setTimeout(() => {
          wasDraggingRef.current = false
        }, 50)
      }
    }
  }, [])

  // Check if a seat click should be suppressed because the user just dragged
  const shouldSuppressClick = useCallback(() => {
    return wasDraggingRef.current
  }, [])

  // Convert SVG (x, y) coordinates to container-relative pixel coordinates (for tooltip)
  const svgPointToContainerPoint = useCallback(
    (svgX: number, svgY: number): { x: number; y: number } | null => {
      const containerEl = viewportRef.current
      const metrics = getSvgMetrics(currentCamRef.current)
      if (!containerEl || !metrics) return null

      const containerRect = containerEl.getBoundingClientRect()
      const { rect, scale, offsetX, offsetY } = metrics
      const cam = currentCamRef.current

      return {
        x: rect.left - containerRect.left + offsetX + (svgX - cam.x) * scale,
        y: rect.top - containerRect.top + offsetY + (svgY - cam.y) * scale,
      }
    },
    [getSvgMetrics]
  )

  const vbW = baseWidth / camera.zoom
  const vbH = baseHeight / camera.zoom
  const viewBoxString = `${camera.x.toFixed(2)} ${camera.y.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`

  return {
    viewportRef,
    svgRef,
    camera,
    viewBoxString,
    isPanning,
    minZoom,
    maxZoom,
    zoomIn,
    zoomOut,
    resetView,
    fitToScreen,
    shouldSuppressClick,
    svgPointToContainerPoint,
    pointerHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
    },
  }
}
