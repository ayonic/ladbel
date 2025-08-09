"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={[
        "sticky top-0 z-50 w-full transition-all",
        scrolled ? "bg-white/90 backdrop-blur border-b border-lime-200" : "bg-white",
      ].join(" ")}
      aria-label="Site header"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="#home" className="flex items-center gap-2">
          <Image
            src="/images/labdel.png"
            alt="Ladbel Agro Commodities logo"
            width={32}
            height={32}
            className="rounded-full object-contain"
            priority
          />
          <span className="font-semibold text-green-900">Ladbel Agro Commodities</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <a className="text-sm hover:text-green-800" href="#about">
            About
          </a>
          <a className="text-sm hover:text-green-800" href="#products">
            Products
          </a>
          <a className="text-sm hover:text-green-800" href="#commitment">
            Commitment
          </a>
          <a className="text-sm hover:text-green-800" href="#team">
            Team
          </a>
          <a className="text-sm hover:text-green-800" href="#contact">
            Contact
          </a>
        </nav>
        <Link
          href="https://wa.me/2348036472201?text=Hello%20Ladbel%20Agro%20Commodities"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block"
        >
          <Button className="h-9 bg-green-800 hover:bg-green-900 text-white gap-2">
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </Button>
        </Link>
      </div>
    </header>
  )
}
