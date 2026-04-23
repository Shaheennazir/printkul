"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { buildGenericWhatsAppURL } from "@/lib/whatsapp"
import { MessageCircle } from "lucide-react"

export function FloatingWhatsApp() {
  const [waNumber, setWaNumber] = useState("919876543210")
  const supabase = createClient()

  useEffect(() => {
    async function fetchWaNumber() {
      const { data } = await supabase
        .from("site_content")
        .select("value")
        .eq("key", "whatsapp_number")
        .single()

      if (data?.value) {
        setWaNumber(data.value)
      }
    }
    fetchWaNumber()
  }, [])

  const waUrl = buildGenericWhatsAppURL(waNumber)

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all hover:scale-110 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" />

      {/* Tooltip */}
      <span className="absolute right-full mr-3 px-3 py-2 bg-[#1a1a2e] text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Chat on WhatsApp
      </span>

      {/* Pulse ring */}
      <span className="absolute w-full h-full rounded-full bg-green-500 animate-ping opacity-30" />
    </a>
  )
}