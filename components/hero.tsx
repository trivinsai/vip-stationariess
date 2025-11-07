"use client"

import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-primary/30">
      <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
        <div className="animate-in fade-in-50 slide-in-from-left-4">
          <h1 className="text-balance text-3xl font-semibold leading-tight md:text-4xl">
            All Types of School & Office Stationery Suppliers
          </h1>
          <p className="mt-3 text-muted-foreground">Established in 1996 — 29 Years of Trusted Service</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="rounded-full">
              <a href="tel:08460232921" aria-label="Call VIP Stationers">
                Call Now
              </a>
            </Button>
            <Button asChild variant="secondary" className="rounded-full">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Shop%20No-237%2C%20Naigaon%20Cross%20Rd%2C%20Naigaon%2C%20Dadar%2C%20Wadala%20Industrial%2C%20Dadar%20East%2C%20Mumbai%20400014"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get Directions to VIP Stationers"
              >
                Get Directions
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-full bg-transparent">
              <a
                href="https://wa.me/918460232921"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp VIP Stationers"
              >
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
        <div className="animate-in fade-in-50 zoom-in-50">
          <img
            src="/hero1.jpg"
            alt="Stationery assortment"
            className="h-auto w-full rounded-lg border object-cover"
          />
        </div>
      </div>
    </div>
  )
}
