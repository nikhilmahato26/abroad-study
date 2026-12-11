import { useCallback, useEffect, useRef, useState } from 'react'

export function useCopyToClipboard(timeoutMs = 2500) {
  const [copiedKey, setCopiedKey] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const copyText = useCallback(
    async (value, key = 'default') => {
      try {
        await navigator.clipboard.writeText(value)
        setCopiedKey(key)
        if (timerRef.current) clearTimeout(timerRef.current)
        timerRef.current = setTimeout(() => setCopiedKey(''), timeoutMs)
        return true
      } catch {
        return false
      }
    },
    [timeoutMs]
  )

  return { copiedKey, copyText }
}
