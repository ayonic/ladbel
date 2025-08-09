"use client"

import Link from "next/link"
import { MessageCircle } from "lucide-react"

export default function WhatsappFloat() {
  return (
    <Link
      href="https://wa.me/2348036472201?text=Hello%20Ladbel%20Agro%20Commodities"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-800 text-white shadow-lg transition hover:scale-105 hover:bg-green-900"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </Link>
  )
}
