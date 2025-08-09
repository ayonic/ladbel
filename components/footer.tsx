import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { useEffect, useState } from "react"

export default function Footer() {
  const [year, setYear] = useState<number | null>(null)
  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])
  return (
    <footer className="border-t border-lime-200 bg-white">
      <div className="container mx-auto grid gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Image
              src="/images/labdel.png"
              alt="Ladbel Agro Commodities logo"
              width={32}
              height={32}
              className="rounded-full object-contain"
            />
            <span className="font-semibold text-green-900">Ladbel Agro Commodities</span>
          </div>
          <p className="text-sm text-zinc-700">
            Export-ready Nigerian agricultural products with assured quality and reliable delivery.
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold text-green-900">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:text-green-800" href="#about">
                About
              </a>
            </li>
            <li>
              <a className="hover:text-green-800" href="#products">
                Products
              </a>
            </li>
            <li>
              <a className="hover:text-green-800" href="#commitment">
                Our Commitment
              </a>
            </li>
            <li>
              <a className="hover:text-green-800" href="#contact">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold text-green-900">Contact</h4>
          <div className="flex items-start gap-2 text-sm text-zinc-700">
            <MapPin className="mt-0.5 h-4 w-4 text-green-800" />
            <span>Block E, 13–14, Export House, Bahago Plaza, Tunga, Minna, Niger State, Nigeria</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-4 w-4 text-green-800" />
            <Link href="tel:+2348067225030" className="hover:underline">
              +234 806 722 5030
            </Link>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MessageCircle className="h-4 w-4 text-green-800" />
            <Link href="https://wa.me/2348036472201" className="hover:underline" target="_blank">
              +234 803 647 2201
            </Link>
          </div>
          <div className="flex items-start gap-2 text-sm">
            <Mail className="mt-0.5 h-4 w-4 text-green-800" />
            <div className="flex flex-col">
              <a href="mailto:tjbello79@gmail.com" className="hover:underline">
                tjbello79@gmail.com
              </a>
              <a href="mailto:ladbelagro@gmail.com" className="hover:underline">
                ladbelagro@gmail.com
              </a>
            </div>
          </div>
          <p className="text-xs text-zinc-500 pt-2">Contact Person: Director – Bello Tijani</p>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold text-green-900">Quick Actions</h4>
          <div className="flex flex-col gap-2">
            <Link href="#products" className="text-sm hover:text-green-800">
              Explore Products
            </Link>
            <Link href="#contact" className="text-sm hover:text-green-800">
              Request a Quote
            </Link>
            <Link href="https://wa.me/2348036472201" className="text-sm hover:text-green-800">
              Chat on WhatsApp
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-lime-200 py-4 text-center text-xs text-zinc-600">
        © {year ? year : ""} Ladbel Agro Commodities. All rights reserved.<br />
         <a href="https://wa.me/2348089456258" target="_blank" rel="noopener noreferrer">Developed by Ayodeji Ajide</a>
      </div>
    </footer>
  )
}
