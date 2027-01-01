'use client';
export default function CookiePreferencesButton() {
  return <button type="button" className="text-sm text-white/80 underline underline-offset-2 hover:text-white focus-visible:outline focus-visible:outline-2" onClick={() => window.dispatchEvent(new Event('proterm:cookie-preferences'))}>Preferințe cookie</button>;
}
