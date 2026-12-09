"use client"

import { useState } from "react"
import { Loader2, Check, X } from "lucide-react"

/**
 * Asks a seeker for WhatsApp job alerts, on the dashboard.
 *
 * The consent toggle already existed on the profile page, but inside a
 * collapsed "edit preferences" panel — the same panel that holds job
 * categories. That is why exactly the same three of sixty-six seekers had set
 * both, and why one person in total had opted in while sixty had a phone we
 * could not message.
 *
 * So this is not a second switch; it is the same consent, asked where people
 * actually are. It appears once, takes one tap, and never nags: dismissing it
 * is remembered locally, and granting it removes it for good.
 *
 * What it must not become: a pre-ticked box, a modal nobody can escape, or a
 * condition of applying. A MARKETING template may only go to someone who
 * actively asked for it, and consent collected by exhaustion is not consent.
 */
export default function JobAlertsOptIn({
  initial,
  hasPhone,
}: {
  initial: boolean
  hasPhone: boolean
}) {
  const [optIn, setOptIn] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [dismissed, setDismissed] = useState(() => {
    // Wrapped because storage throws in a private window, and a banner that
    // crashes the dashboard is far worse than one shown twice.
    try {
      return localStorage.getItem("job-alerts-prompt-dismissed") === "1"
    } catch {
      return false
    }
  })

  // Nothing to ask for if they already said yes, or if we have no number to
  // message in the first place.
  if (optIn || dismissed || !hasPhone) return null

  function dismiss() {
    setDismissed(true)
    try {
      localStorage.setItem("job-alerts-prompt-dismissed", "1")
    } catch {
      /* fine — it reappears next visit, which is not harmful */
    }
  }

  async function accept() {
    setSaving(true)
    try {
      const res = await fetch("/api/notifications/whatsapp-consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optIn: true }),
      })
      if (!res.ok) throw new Error()
      setOptIn(true)
    } catch {
      setSaving(false)
      // Left in place rather than showing an error: the next tap retries, and
      // a failed opt-in is not something to apologise for at length.
    }
  }

  return (
    <div className="flex items-start gap-4 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-2xl p-4">
      <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="text-emerald-600" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.004a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23Z" />
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-emerald-900">
          नई नौकरी की जानकारी WhatsApp पर पाएं
        </p>
        <p className="text-xs text-emerald-700/80 mt-1 leading-relaxed">
          आपके काम से मिलती-जुलती नई नौकरी आने पर हम आपको WhatsApp पर बताएंगे।
          कभी भी बंद कर सकते हैं।
        </p>

        <div className="flex items-center gap-2 mt-3">
          <button
            type="button"
            onClick={accept}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 transition-colors"
          >
            {saving ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />}
            हां, भेजें
          </button>
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
          >
            <X size={13} />
            अभी नहीं
          </button>
        </div>
      </div>
    </div>
  )
}
