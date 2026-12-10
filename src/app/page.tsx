import {
  Plane,
  ShieldCheck,
  ThermometerSnowflake,
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  Globe2,
  Sprout,
} from "lucide-react";
import PublicHeader from "@/components/PublicHeader";
import ContactForm from "@/components/ContactForm";

const PRODUCTS = [
  {
    name: "Fresh Basil",
    category: "Culinary Herbs",
    description:
      "Aromatic, vibrant green sweet basil harvested at peak freshness and packed for air freight.",
  },
  {
    name: "Fresh Rosemary",
    category: "Culinary Herbs",
    description:
      "Fragrant, sturdy sprigs grown in Kenya's highland soils with extended cold-chain shelf life.",
  },
  {
    name: "Fresh Thyme",
    category: "Culinary Herbs",
    description:
      "Rich, earthy thyme stems carefully sorted, sleeved, and pre-cooled within hours of harvest.",
  },
  {
    name: "Oregano & Chives",
    category: "Culinary Herbs",
    description:
      "Specialty Mediterranean herbs tailored to wholesale distributors and hospitality buyers.",
  },
  {
    name: "Red & Green Chillies",
    category: "Fresh Produce",
    description:
      "Crisp, uniform-grade chillies packed in ventilated export cartons for international markets.",
  },
  {
    name: "Kenyan Avocados",
    category: "Fresh Produce",
    description:
      "Export-grade Hass and Fuerte avocados carefully graded and tray-packed for air shipment.",
  },
];

const STANDARDS = [
  {
    icon: ThermometerSnowflake,
    title: "End-to-End Cold Chain",
    description:
      "Rapid pre-cooling and temperature-controlled cold room storage preserve freshness from farm to airport.",
  },
  {
    icon: ShieldCheck,
    title: "Full Export Compliance",
    description:
      "Agronomist-supervised sourcing, phytosanitary certification, and complete customs & eTIMS documentation.",
  },
  {
    icon: Plane,
    title: "Direct Air Freight",
    description:
      "Reliable weekly air cargo dispatches from Nairobi (JKIA) to Jeddah, the Gulf, and global hubs.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <PublicHeader />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-emerald-950 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#34d399,transparent_55%)]"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold text-emerald-200">
                <Globe2 className="h-3.5 w-3.5" />
                Nairobi, Kenya &rarr; Middle East &amp; Global Markets
              </div>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]">
                Farm-Fresh Kenyan Herbs &amp; Produce, Delivered by Air.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-2xl">
                Takona Agrovista Limited connects international wholesalers and
                fresh produce importers with premium Kenyan basil, rosemary,
                thyme, oregano, chives, chillies, and avocados — harvested,
                graded, and air-freighted with precision.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-amber-400 px-6 text-sm font-bold text-slate-950 hover:bg-amber-300 transition shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  Request Export Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#products"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white hover:bg-white/15 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  Explore Produce Catalog
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="py-16 sm:py-20 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Our Export Range
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Freshly Harvested, Export-Packed
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Consistent weekly supply sourced from trusted Kenyan farms,
                custom-packed in branded boxes, sleeves, or trays to meet buyer
                specifications.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((product) => (
                <div
                  key={product.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-emerald-300 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                      {product.category}
                    </span>
                    <Sprout className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Standards */}
        <section id="standards" className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Why Partner With Takona
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Built for Reliable International Trade
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {STANDARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 p-6 sm:p-7 bg-slate-50/60"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-16 sm:py-20 bg-emerald-950 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-2 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                About Takona Agrovista Limited
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
                Kenyan Agricultural Excellence, Exported With Care
              </h2>
              <p className="mt-4 text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                Based in Kenya, Takona Agrovista Limited specializes in the
                sourcing, quality inspection, export packaging, and air freight
                of fresh culinary herbs and horticultural produce. We work
                closely with agronomists, cold-room partners, and freight
                forwarders to ensure every airway bill arrives fresh and on
                schedule.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                  100%
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-emerald-100">
                  Agronomist-Inspected Produce
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                  24–48h
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-emerald-100">
                  Farm Harvest to Destination Airport
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                  8+
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-emerald-100">
                  Core Herb &amp; Produce Varieties
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400">
                  Weekly
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-emerald-100">
                  Scheduled Air Freight Shipments
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 sm:py-20 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Get In Touch
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Start an Export Partnership
              </h2>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                Looking for a dependable fresh herb and produce exporter from
                Kenya? Send us your product requirements, target volumes, and
                destination airport.
              </p>

              <div className="mt-8 space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Location</div>
                    <div>Nairobi, Kenya (JKIA Export Corridor)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Email</div>
                    <div>exports@takonaagrovista.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Phone</div>
                    <div>+254 700 000 000</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer (intentionally no link to /admin) */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Takona Agrovista Limited. All
            rights reserved.
          </div>
          <div>Fresh Kenyan Herbs &amp; Horticultural Exports</div>
        </div>
      </footer>
    </div>
  );
}
