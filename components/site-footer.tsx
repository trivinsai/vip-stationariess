"use client"

import Link from "next/link"

export default function SiteFooter() {
  return (
    <footer className="border-t bg-muted/60">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="font-medium">VIP Stationers</p>
          <div className="flex gap-4">
            <Link href="/about" className="underline-offset-4 hover:underline">
              About
            </Link>
            <Link href="/products" className="underline-offset-4 hover:underline">
              Products
            </Link>
            <Link href="/contact" className="underline-offset-4 hover:underline">
              Contact
            </Link>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-1 text-muted-foreground">
          <a href="mailto:vipstationers@gmail.com" className="hover:underline">
            vipstationers@gmail.com
          </a>
          <a href="mailto:vibstationers1@gmail.com" className="hover:underline">
            vibstationers1@gmail.com
          </a>
          <p className="text-xs">&copy; {new Date().getFullYear()} VIP Stationers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
