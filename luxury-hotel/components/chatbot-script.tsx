"use client"

import { useEffect } from "react"

export function ChatbotScript() {
  useEffect(() => {
    // Create script element
    const script = document.createElement("script")
    script.src =
      "https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/15/00/20251015003405-C8D91S1L.json"
    script.async = true

    // Append to body
    document.body.appendChild(script)

    // Cleanup
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return null
}
