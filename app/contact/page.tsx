"use client"

import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import Section from "@/components/section"

export default function ContactPage() {
  return (
    <main className="bg-white text-gray-900">
      <SiteHeader />

      <Section>
        <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-2 items-start">
          {/* Contact Info */}
          <div className="animate-in fade-in-50 space-y-6">
            <h1 className="text-3xl font-bold text-black">Contact Us</h1>
            <p className="text-lg text-gray-800">
              We’d love to hear from you! Whether you have questions about our products, services, or need assistance, reach out to us using the details below.
            </p>

            <div className="space-y-4 text-gray-900">
              <div>
                <h2 className="font-semibold text-lg">Address</h2>
                <p>Shop No-237, Naigaon Cross Rd, Naigaon, Dadar, Wadala Industrial, Dadar East, Mumbai – 400014</p>
              </div>

              <div>
                <h2 className="font-semibold text-lg">Email</h2>
                <p>
                  <a href="mailto:vipstationers@gmail.com" className="hover:underline">
                    vipstationers@gmail.com
                  </a>{" "}
                  /{" "}
                  <a href="mailto:vibstationers1@gmail.com" className="hover:underline">
                    vibstationers1@gmail.com
                  </a>
                </p>
              </div>

              <div>
                <h2 className="font-semibold text-lg">Phone</h2>
                <p>
                  <a href="tel:08460232921" className="hover:underline">
                    08460232921
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="animate-in fade-in-50">
            <h2 className="text-xl font-semibold text-black mb-3">Find Us on Google Maps</h2>
            <div className="overflow-hidden rounded-lg border shadow-lg">
              <iframe
                title="VIP Stationers Location"
                src="https://www.google.com/maps?q=Shop%20No-237%2C%20Naigaon%20Cross%20Rd%2C%20Naigaon%2C%20Dadar%2C%20Wadala%20Industrial%2C%20Dadar%20East%2C%20Mumbai%20400014&output=embed"
                className="w-full h-[320px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </Section>

      <SiteFooter />
    </main>
  )
}
