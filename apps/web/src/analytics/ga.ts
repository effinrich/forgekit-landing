import ReactGA from 'react-ga4'

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined

let initialized = false

export function initGa(): void {
  if (initialized || !GA_MEASUREMENT_ID) {
    return
  }

  ReactGA.initialize(GA_MEASUREMENT_ID, {
    gtagOptions: {
      send_page_view: false,
    },
  })
  initialized = true
}

export function trackPageview(path: string, title?: string): void {
  if (!initialized) {
    return
  }

  ReactGA.send({
    hitType: 'pageview',
    page: path,
    ...(title ? { title } : {}),
  })
}
