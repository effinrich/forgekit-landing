import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { initGa, trackPageview } from './ga'

export function usePageTracking(): void {
  const location = useLocation()

  useEffect(() => {
    initGa()
  }, [])

  useEffect(() => {
    const path = `${location.pathname}${location.search}`
    trackPageview(path, document.title)
  }, [location.pathname, location.search])
}
