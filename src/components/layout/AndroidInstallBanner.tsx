"use client"

import { useEffect, useState } from "react"
import { X, Smartphone } from "lucide-react"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.nyxensolutions.jobs24india"
const DISMISSED_KEY = "app_banner_dismissed_v1"

function isAndroid(): boolean {
  if (typeof navigator === "undefined") return false
  return /android/i.test(navigator.userAgent)
}

export default function AndroidInstallBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!isAndroid()) return
    try {
      if (localStorage.getItem(DISMISSED_KEY)) return
    } catch {}
    setVisible(true)
  }, [])

  function dismiss() {
    setVisible(false)
    try { localStorage.setItem(DISMISSED_KEY, "1") } catch {}
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
      <div className="bg-[#1a3461] text-white px-4 py-3 flex items-center gap-3 shadow-2xl">
        {/* App icon */}
        <div className="shrink-0 w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
          <Smartphone size={20} className="text-white" />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold leading-tight">Get the Jobs24India App</p>
          <p className="text-xs text-blue-200 mt-0.5 truncate">Find jobs faster on Android</p>
        </div>

        {/* CTA */}
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={dismiss}
          className="shrink-0 bg-[#f97316] text-white text-xs font-bold px-3 py-2 rounded-lg hover:bg-orange-500 transition-colors"
        >
          Install
        </a>

        {/* Close */}
        <button
          onClick={dismiss}
          aria-label="Dismiss"
          className="shrink-0 p-1 text-blue-200 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
