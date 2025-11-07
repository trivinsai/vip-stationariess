import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import Section from "@/components/section"
import Hero from "@/components/hero"
import ServiceGrid from "@/components/service-grid"
import ProductGrid from "@/components/product-grid"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main>
      <SiteHeader />

      <Section>
        <Hero />
      </Section>

      <Section id="info" className="bg-secondary/40">
        <div className="animate-in fade-in-50">
          <h2 className="text-2xl font-semibold">Welcome to VIP Stationers</h2>
          <p className="mt-2 text-pretty text-muted-foreground">
            We are your one-stop shop for school and office stationery in Dadar East, Mumbai. Since 1996, we’ve proudly
            served our community with quality products and reliable services.
          </p>
          <div className="mt-4 grid gap-2 text-sm">
            <p>
              <span className="font-medium">Phone:</span> 08460232921
            </p>
            <p>
              <span className="font-medium">Email:</span> vipstationers@gmail.com, vibstationers1@gmail.com
            </p>
            <p className="text-pretty">
              <span className="font-medium">Address:</span> Shop No-237, Naigaon Cross Rd, Naigaon, Dadar, Wadala
              Industrial, Dadar East, Mumbai – 400014
            </p>
          </div>
        </div>
      </Section>

      <Section id="services">
        <h2 className="text-2xl font-semibold">Our Services</h2>
        <p className="mt-2 text-muted-foreground">Fast and professional office services.</p>
        <div className="mt-6">
          <ServiceGrid />
        </div>
      </Section>

      <Section id="products" className="bg-accent/30">
        <h2 className="text-2xl font-semibold">Product Showcase</h2>
        <p className="mt-2 text-muted-foreground">Browse popular stationery categories.</p>

        {/* Show only first 4 products */}
        <div className="mt-6">
          <ProductGrid limit={4} />
        </div>

        {/* View more button */}
        <div className="mt-8 flex justify-center">
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link href="/products">View More Products</Link>
          </Button>
        </div>
      </Section>

      <SiteFooter />
    </main>
  )
}
