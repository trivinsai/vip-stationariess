"use client"

const services = ["Xerox", "Printout", "Binding", "Lamination", "New Cartridge Refilling"]

export default function ServiceGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {services.map((s) => (
        <div
          key={s}
          className="animate-in fade-in-50 rounded-lg border bg-card p-5 shadow-sm transition-transform hover:scale-[1.02]"
        >
          <h3 className="text-lg font-semibold">{s}</h3>
          <p className="mt-1 text-sm text-muted-foreground">Professional and reliable service.</p>
        </div>
      ))}
    </div>
  )
}
