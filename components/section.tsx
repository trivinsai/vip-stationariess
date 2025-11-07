"use client"

import type React from "react"

import { cn } from "@/lib/utils"

export default function Section({
  className,
  children,
  id,
}: { className?: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className={cn("w-full", className)}>
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">{children}</div>
    </section>
  )
}
