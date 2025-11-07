import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import Section from "@/components/section"

export default function AboutPage() {
  return (
    <main className="bg-gradient-to-b from-amber-50/40 to-white text-gray-900">
      <SiteHeader />

      {/* About Intro */}
      <Section>
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div className="animate-in fade-in-50">
            <h1 className="text-4xl font-bold text-black mb-3">About VIP Stationers</h1>
            <p className="text-lg text-gray-900 leading-relaxed">
              Established in 1996, VIP Stationers has proudly served Dadar East, Mumbai, offering a complete range of school and office stationery. With over 29 years of trusted service, we provide not just stationery but also essential services like xerox, printouts, binding, lamination, and cartridge refilling.
            </p>
            <ul className="mt-4 list-disc pl-5 text-gray-900">
              <li>Serving since 1996 – 29 years of excellence</li>
              <li>Trusted by schools, offices, and professionals</li>
              <li>Complete printing, lamination, and binding solutions</li>
              <li>Personalized customer service and reliable delivery</li>
            </ul>
          </div>
          <div className="animate-in fade-in-50 zoom-in-50">
            <img
              src="/about.jpg"
              alt="VIP Stationers shop interior"
              className="h-auto w-full rounded-lg shadow-lg border object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Mission Section */}
      <Section className="bg-amber-50/50 py-16">
        <div className="max-w-4xl mx-auto text-center animate-in fade-in-50">
          <h2 className="text-3xl font-bold text-black mb-4">Our Mission</h2>
          <p className="text-lg text-gray-900 leading-relaxed">
            Our mission is to make top-quality stationery and printing services accessible and affordable for every student, office, and professional. We aim to simplify your daily workflow through premium stationery, reliable service, and modern printing solutions — all under one roof.
          </p>
        </div>
      </Section>

      {/* Vision Section */}
      <Section className="py-16">
        <div className="max-w-4xl mx-auto text-center animate-in fade-in-50">
          <h2 className="text-3xl font-bold text-black mb-4">Our Vision</h2>
          <p className="text-lg text-gray-900 leading-relaxed">
            To be Mumbai’s most trusted stationery supplier by delivering consistent quality, innovation, and customer satisfaction. We envision a future where every student and professional finds everything they need — from pen to print — at VIP Stationers.
          </p>
        </div>
      </Section>

      {/* Core Values */}
      <Section className="bg-gradient-to-r from-amber-50 to-white py-16">
        <div className="max-w-5xl mx-auto animate-in fade-in-50">
          <h2 className="text-3xl font-bold text-black text-center mb-8">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-black mb-2">Quality</h3>
              <p className="text-gray-900">We never compromise on the quality of our stationery and printing materials.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-black mb-2">Customer Focus</h3>
              <p className="text-gray-900">We build long-term relationships by providing honest service and personalized support.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-black mb-2">Integrity</h3>
              <p className="text-gray-900">We believe in transparency, trust, and professionalism in every interaction.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Info Summary */}
      <Section className="text-center py-12">
        <h3 className="text-2xl font-semibold text-black mb-2">Visit Us</h3>
        <p className="text-gray-900">
          Shop No-237, Naigaon Cross Rd, Wadala Industrial, Dadar East, Mumbai - 400014
        </p>
        <p className="mt-2 text-gray-900">
          Email: <a href="mailto:vipstationers@gmail.com" className="hover:underline">vipstationers@gmail.com</a> /{" "}
          <a href="mailto:vibstationers1@gmail.com" className="hover:underline">vibstationers1@gmail.com</a>
        </p>
      </Section>

      <SiteFooter />
    </main>
  )
}
