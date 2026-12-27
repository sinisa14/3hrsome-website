// Analytics utility — pushes events to GTM dataLayer
// Used by CTA buttons across the site

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

export function trackCTAClick(ctaLabel: string, ctaLocation: string) {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
      event: "cta_click",
      cta_label: ctaLabel,
      cta_location: ctaLocation,
      cta_url: "https://tidycal.com/sinisaj/build-your-team-call",
    });
  }
}

export function trackEmailClick(location: string) {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
      event: "email_click",
      cta_location: location,
      cta_url: "mailto:recruiting@3hrsome.com",
    });
  }
}
