import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import Section from "@/components/section"
import ProductGrid from "@/components/product-grid"
import { Button } from "@/components/ui/button"

const services = ["Xerox", "Printout", "Binding", "Lamination", "New Cartridge Refilling"]

export default function ProductsPage() {
  return (
    <main>
      <SiteHeader />

      <Section>
        <h1 className="text-3xl font-semibold">Products</h1>
        <p className="mt-2 text-muted-foreground">Explore our stationery categories and office supply services.</p>

        <div className="mt-6">
          <ProductGrid />
        </div>
      </Section>

      <Section className="bg-secondary/40">
        <h2 className="text-2xl font-semibold">Office Supply Services</h2>
        <p className="mt-2 text-muted-foreground">Quality services at fair prices.</p>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {services.map((s) => (
            <div key={s} className="animate-in fade-in-50 rounded-lg border bg-card p-5 shadow-sm">
              <h3 className="text-lg font-semibold">{s}</h3>
              <p className="mt-1 text-sm text-muted-foreground">Available in-store.</p>
              <div className="mt-4">
                <Button asChild size="sm" className="rounded-full">
                  <a href="/contact">View Details</a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <SiteFooter />
    </main>
  )
}
