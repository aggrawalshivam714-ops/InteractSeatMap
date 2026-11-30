import { useState, useEffect } from 'react'
import { formatCountdown } from '@/utilities/formatters'

interface UseCountdownTimerReturn {
  secondsLeft: number
  formattedTime: string
  isExpired: boolean
  isWarning: boolean // less than 2 minutes left
}

export function useCountdownTimer(
  expiresAtTimestamp: number | null,
  onExpire?: () => void
): UseCountdownTimerReturn {
  const calculateRemaining = () => {
    if (!expiresAtTimestamp) return 0
    return Math.max(0, Math.floor((expiresAtTimestamp - Date.now()) / 1000))
  }

  const [secondsLeft, setSecondsLeft] = useState<number>(calculateRemaining)

  useEffect(() => {
    if (!expiresAtTimestamp) return

    const intervalId = setInterval(() => {
      const remaining = Math.max(0, Math.floor((expiresAtTimestamp - Date.now()) / 1000))
      setSecondsLeft(remaining)

      if (remaining <= 0) {
        onExpire?.()
      }
    }, 1000)

    return () => clearInterval(intervalId)
  }, [expiresAtTimestamp, onExpire])

  const effectiveSeconds = expiresAtTimestamp ? secondsLeft : 0

  return {
    secondsLeft: effectiveSeconds,
    formattedTime: formatCountdown(effectiveSeconds),
    isExpired: effectiveSeconds === 0 && expiresAtTimestamp !== null,
    isWarning: effectiveSeconds > 0 && effectiveSeconds <= 120,
  }
}
