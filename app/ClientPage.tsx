"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Phone, Mail, MapPin, Sprout, Wheat, Leaf, Package, ShieldCheck, Truck } from "lucide-react"
import AnimatedSection from "@/components/animated-section"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsappFloat from "@/components/whatsapp-float"

export default function ClientPage() {
  return (
    <div className="min-h-[100dvh] bg-white text-zinc-900 scroll-smooth">
      <Header />
      <main>
        {/* Hero */}
        <section id="home" className="relative overflow-hidden" aria-label="Hero">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_20rem_at_0%_0%,rgba(217,249,157,0.35),transparent),radial-gradient(40rem_20rem_at_100%_0%,rgba(217,249,157,0.35),transparent)]" />
          <div className="container mx-auto px-4 py-16 md:py-24 lg:py-28">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <AnimatedSection className="space-y-6">
                <Badge className="bg-lime-200 text-green-900 border border-lime-300">Trusted Nigerian Exporter</Badge>
                <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                  Premium Agro Commodities from Nigeria’s fertile farmlands
                </h1>
                <p className="text-zinc-700 md:text-lg">
                  Ladbel Agro Commodities delivers export‑ready crops — processed, packaged, and shipped to meet global
                  standards.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="https://wa.me/2348036472201?text=Hello%20Ladbel%20Agro%20Commodities%2C%20I%27d%20like%20to%20request%20a%20quote."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="h-11 bg-green-800 hover:bg-green-900 text-white gap-2">
                      <MessageCircle className="h-4 w-4" />
                      Request a Quote
                    </Button>
                  </Link>
                  <a href="#products">
                    <Button
                      variant="outline"
                      className="h-11 border-green-800 text-green-800 hover:bg-lime-100 bg-transparent"
                    >
                      View Products
                    </Button>
                  </a>
                </div>
                <div className="flex items-center gap-6 pt-4">
                  <div>
                    <div className="text-2xl font-bold text-green-800">100%</div>
                    <div className="text-sm text-zinc-600">Quality Assured</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-800">30+</div>
                    <div className="text-sm text-zinc-600">Global Clients</div>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={0.1}>
                <div className="relative mx-auto aspect-[4/3] w-full max-w-[640px] overflow-hidden rounded-2xl ring-1 ring-lime-200">
                  <Image
                    src="/images/labdel.png"
                    alt="Ladbel Agro Commodities logo"
                    fill
                    className="object-contain"
                    priority
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-lime-100/20" />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <AnimatedSection className="mx-auto max-w-3xl text-center space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold">About Ladbel Agro Commodities</h2>
              <p className="text-zinc-700">
                Ladbel Agro Commodities is a trusted supplier and exporter of high-quality agricultural products sourced
                from Nigeria’s fertile farmlands. We are committed to providing premium, sustainably sourced produce to
                meet both local and international market demands. With a focus on excellence, we ensure that every
                product is processed, packaged, and delivered to meet global quality standards.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="py-16 md:py-24 bg-lime-50">
          <div className="container mx-auto px-4">
            <AnimatedSection className="mb-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold">Our Products</h2>
              <p className="text-zinc-700">
                We specialize in the supply and export of premium Nigerian agro commodities.
              </p>
            </AnimatedSection>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <ProductCard
                title="Sesame Seed"
                description="Clean, high-oil content seeds for food and industrial use."
                image="/images/sesame-seed.png"
                icon={<Sprout className="h-5 w-5 text-green-800" />}
              />
              <ProductCard
                title="Cashew Nut"
                description="Premium quality nuts, carefully sorted and processed."
                image="/images/cashew-nut.png"
                icon={<Package className="h-5 w-5 text-green-800" />}
              />
              <ProductCard
                title="Sheanut"
                description="Raw shea nuts for cosmetic and food industries."
                image="/images/sheanut.png"
                icon={<Leaf className="h-5 w-5 text-green-800" />}
              />
              <ProductCard
                title="Soya Beans"
                description="Non-GMO, protein-rich beans for various uses."
                image="/images/soy-beans.png"
                icon={<Wheat className="h-5 w-5 text-green-800" />}
              />
              <ProductCard
                title="Ginger"
                description="Fresh and dried ginger with high flavor and medicinal value."
                image="/images/ginger.png"
                icon={<Sprout className="h-5 w-5 text-green-800" />}
              />
              <ProductCard
                title="Paddy Rice"
                description="High-yield, locally sourced paddy rice."
                image="/images/paddy-rice.png"
                icon={<Wheat className="h-5 w-5 text-green-800" />}
              />
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section id="commitment" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-2">
              <AnimatedSection className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold">Our Commitment</h2>
                <p className="text-zinc-700">
                  We prioritize quality, reliability, and customer satisfaction, ensuring that every transaction builds
                  trust and long-term business relationships.
                </p>
                <ul className="grid gap-3 text-zinc-800">
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="mt-1 h-5 w-5 text-green-800" />
                    <span>Rigorous quality control across cleaning, sorting, and packaging</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Truck className="mt-1 h-5 w-5 text-green-800" />
                    <span>Reliable logistics and on-time deliveries</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sprout className="mt-1 h-5 w-5 text-green-800" />
                    <span>Sustainably sourced, farm-to-port traceability</span>
                  </li>
                </ul>
              </AnimatedSection>
              <AnimatedSection delay={0.1}>
                <Card className="border-lime-200">
                  <CardHeader>
                    <CardTitle className="text-green-900">Company Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-zinc-700">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-green-800 shrink-0" />
                      <p>Block E, 13–14, Export House, Bahago Plaza, Tunga, Minna, Niger State, Nigeria</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-green-800 shrink-0" />
                      <div className="space-y-1">
                        <a href="tel:+2348067225030" className="hover:underline">
                          Direct Line: +234 806 722 5030
                        </a>
                        <div>
                          <Link
                            href="https://wa.me/2348036472201"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 hover:underline"
                          >
                            <MessageCircle className="h-4 w-4 text-green-800" />
                            WhatsApp: +234 803 647 2201
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-green-800 shrink-0" />
                      <div className="flex flex-col">
                        <a href="mailto:tjbello79@gmail.com" className="hover:underline">
                          tjbello79@gmail.com
                        </a>
                        <a href="mailto:ladbelagro@gmail.com" className="hover:underline">
                          ladbelagro@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="rounded-md bg-lime-50 p-3 text-sm text-green-900 ring-1 ring-lime-200">
                      Contact Person: Director – Bello Tijani
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Executive Team */}
        <section id="team" className="py-16 md:py-24 bg-lime-50">
          <div className="container mx-auto px-4">
            <AnimatedSection className="mb-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold">Executive Team</h2>
              <p className="text-zinc-700">
                Experienced leadership focused on quality, reliability, and long-term partnerships.
              </p>
            </AnimatedSection>
            <div className="grid gap-6 sm:grid-cols-2">
              <TeamCard
                role="Chief Executive Officer"
                photoSrc="/images/ceo.png"
                alt="Bello Tijani, Chief Executive Officer"
                name="Bello Tijani"
              />
              <TeamCard
                role="Trade Manager"
                photoSrc="/images/trade-manager.png"
                alt="Aisha Yakubu, Trade Manager"
                name="Aisha Yakubu"
              />
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <AnimatedSection className="mx-auto grid max-w-5xl items-center gap-8 rounded-2xl border border-lime-200 bg-lime-50 p-6 md:grid-cols-2 md:p-10">
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-green-900">Let’s Talk Supply and Export</h3>
                <p className="text-zinc-700">
                  Share your requirements and timelines. We’ll respond with product specs, availability, and pricing.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="https://wa.me/2348036472201?text=Hello%20Ladbel%20Agro%20Commodities%2C%20I%27m%20interested%20in%20your%20products."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="bg-green-800 hover:bg-green-900 text-white gap-2">
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </Button>
                  </Link>
                  <Link href="tel:+2348067225030">
                    <Button
                      variant="outline"
                      className="border-green-800 text-green-800 hover:bg-lime-100 bg-transparent"
                    >
                      <Phone className="mr-2 h-4 w-4" />
                      Call Direct Line
                    </Button>
                  </Link>
                </div>
              </div>
              <ContactMiniForm />
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsappFloat />
    </div>
  )
}

function ProductCard({
  title,
  description,
  image,
  icon,
}: {
  title: string
  description: string
  image: string
  icon: React.ReactNode
}) {
  return (
    <AnimatedSection delay={0.05}>
      <Card className="group overflow-hidden border-lime-200 transition-all hover:shadow-lg">
        <div className="relative h-40 w-full overflow-hidden bg-lime-100">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime-200 ring-1 ring-lime-300">
              {icon}
            </span>
            <span className="text-green-900">{title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-700">{description}</p>
        </CardContent>
      </Card>
    </AnimatedSection>
  )
}

function TeamCard({
  role,
  photoSrc,
  alt,
  name
}: {
  role: string
  photoSrc: string
  alt: string
  name?: string
}) {
  return (
    <AnimatedSection delay={0.05}>
      <Card className="overflow-hidden border-lime-200">
        <div className="flex items-center gap-4 p-4">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl ring-2 ring-lime-200">
            <Image src={photoSrc || "/placeholder.svg"} alt={alt} fill className="object-cover" sizes="112px" />
          </div>
          <div className="space-y-1">
            <div className="text-lg font-semibold text-green-900">{role}</div>
            {name && <div className="text-sm text-zinc-700">{name}</div>}
          </div>
        </div>
      </Card>
    </AnimatedSection>
  )
}

function ContactMiniForm() {
  return (
    <Button
      className="bg-green-800 hover:bg-green-900 text-white gap-2"
      as="a"
      href="mailto:ladbelagro@gmail.com,tjbello79@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Mail className="mr-2 h-4 w-4" />
      Send Email
    </Button>
  )
}
