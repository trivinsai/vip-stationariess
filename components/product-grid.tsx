"use client"

import ProductCard from "./product-card"

interface Product {
  title: string
  query: string
  image: string
}

interface ProductGridProps {
  limit?: number
}

const products: Product[] = [
  { title: "Pens", query: "pastel pens stationery", image: "/pen.jpg" },
  { title: "Pencils", query: "pastel pencils stationery", image: "/pencil.jpg" },
  { title: "Notebooks", query: "pastel notebooks stationery", image: "/notebook.jpg" },
  { title: "Notepads", query: "pastel notepads stationery", image: "/notepad.jpg" },
  { title: "Planners", query: "pastel planners stationery", image: "/planners.jpg" },
  { title: "Highlighters", query: "pastel highlighters stationery", image: "/highlighter.jpg" },
  { title: "Journals", query: "pastel journals stationery", image: "/journal.jpg" },
  { title: "To-do Lists", query: "pastel to do lists stationery", image: "/to-do.jpeg" },
  { title: "Sticky Notes", query: "pastel sticky notes stationery", image: "/sticky.jpg" },
  { title: "Bookmarks", query: "pastel bookmarks stationery", image: "/bookmark.jpeg" },
  { title: "Eraser & Correction", query: "pastel erasers stationery", image: "/eraser.jpg" },
  { title: "Sharpeners", query: "pastel sharpeners stationery", image: "/sharpner.jpg" },
]

export default function ProductGrid({ limit }: ProductGridProps) {
  const displayProducts = limit ? products.slice(0, limit) : products

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {displayProducts.map((p) => (
        <ProductCard key={p.title} title={p.title} query={p.query} image={p.image} />
      ))}
    </div>
  )
}
