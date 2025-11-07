"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"

interface ProductCardProps {
  title: string
  query: string
  image: string
}

export default function ProductCard({ title, query, image }: ProductCardProps) {
  return (
    <div className="rounded-2xl shadow-md bg-white overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative w-full h-56">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          priority
        />
      </div>
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <Button
          asChild
          className="bg-blue-600 hover:bg-blue-700 text-white w-full"
        >
          <a
            href={`https://wa.me/918000000000?text=Hi! I’m interested in ${title} (${query}).`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp
          </a>
        </Button>
      </div>
    </div>
  )
}
