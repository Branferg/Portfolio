/**
 * Analytics placeholder.
 * Replace with your real analytics provider (Plausible, Fathom, Vercel Analytics, etc.)
 *
 * Example with Vercel Analytics:
 *   npm install @vercel/analytics
 *   Then add <Analytics /> to src/app/layout.tsx
 *
 * Example with Plausible:
 *   Add <script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js" />
 *   to the <head> in layout.tsx
 */

export function trackEvent(name: string, props?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  // Replace with real call, e.g.: window.plausible?.(name, { props });
  if (process.env.NODE_ENV === "development") {
    console.log("[Analytics]", name, props);
  }
}
