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
  CheckCircle2,
  Clock,
  PackageCheck,
  Award,
} from "lucide-react";
import PublicHeader from "@/components/PublicHeader";
import ContactForm from "@/components/ContactForm";

const PRODUCTS = [
  {
    name: "Fresh Basil",
    category: "Culinary Herbs",
    pack: "Sleeved · Branded Cartons",
    temp: "8–12°C Air Cargo",
    description:
      "Aromatic, vibrant green sweet basil harvested at peak freshness and packed for direct air freight.",
  },
  {
    name: "Fresh Rosemary",
    category: "Culinary Herbs",
    pack: "Bunched · Export Boxes",
    temp: "2–4°C Cold Chain",
    description:
      "Fragrant, sturdy sprigs grown in Kenya's highland soils with extended cold-chain shelf life.",
  },
  {
    name: "Fresh Thyme",
    category: "Culinary Herbs",
    pack: "Sleeved · Pre-Cooled",
    temp: "2–4°C Cold Chain",
    description:
      "Rich, earthy thyme stems carefully sorted, sleeved, and pre-cooled within hours of harvest.",
  },
  {
    name: "Oregano & Chives",
    category: "Culinary Herbs",
    pack: "Custom Wholesale Packs",
    temp: "2–4°C Cold Chain",
    description:
      "Specialty Mediterranean herbs tailored to wholesale distributors and hospitality buyers.",
  },
  {
    name: "Red & Green Chillies",
    category: "Fresh Produce",
    pack: "Ventilated Export Cartons",
    temp: "7–10°C Air Cargo",
    description:
      "Crisp, uniform-grade chillies packed in ventilated export cartons for international markets.",
  },
  {
    name: "Kenyan Avocados",
    category: "Fresh Produce",
    pack: "Graded Export Trays",
    temp: "5–8°C Cold Chain",
    description:
      "Export-grade Hass and Fuerte avocados carefully graded and tray-packed for air shipment.",
  },
];

const STANDARDS = [
  {
    step: "01",
    icon: ThermometerSnowflake,
    title: "End-to-End Cold Chain",
    description:
      "Rapid pre-cooling and temperature-controlled cold room storage preserve freshness from farm to airport tarmac.",
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "Full Export Compliance",
    description:
      "Agronomist-supervised sourcing, phytosanitary certification, and complete customs & eTIMS documentation.",
  },
  {
    step: "03",
    icon: Plane,
    title: "Direct Air Freight",
    description:
      "Reliable weekly air cargo dispatches from Nairobi (JKIA) to Jeddah, Riyadh, Medina, and global hubs.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fafbf8] text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <PublicHeader />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-[#053b2c] to-slate-950 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-emerald-400/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:py-26">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-200">
                  <Globe2 className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  Nairobi JKIA &rarr; Jeddah &middot; Riyadh &middot; Medina &amp; Global Hubs
                </div>
                <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.4rem] leading-[1.08]">
                  Farm-Fresh Kenyan Herbs &amp; Produce,{" "}
                  <span className="text-amber-300">Delivered by Air.</span>
                </h1>
                <p className="mt-5 text-base sm:text-lg text-emerald-100/85 leading-relaxed max-w-2xl">
                  Takona Agrovista Limited connects international wholesalers and
                  fresh produce importers with premium Kenyan basil, rosemary,
                  thyme, oregano, chives, chillies, and avocados — harvested,
                  graded, and air-freighted with precision.
                </p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center gap-2 rounded-xl bg-amber-400 px-6 text-sm font-bold text-slate-950 hover:bg-amber-300 transition shadow-lg shadow-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    Request Export Quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#products"
                    className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white hover:bg-white/15 transition backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    Explore Produce Catalog
                  </a>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-emerald-200/90">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Phytosanitary Certified
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    24–48h Cold-Chain Transit
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Custom Importer Branding
                  </span>
                </div>
              </div>

              {/* Right: Export Dispatch Spec Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-7 backdrop-blur-md shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
                        Export Dispatch Profile
                      </div>
                      <div className="mt-0.5 text-base font-bold text-white">
                        JKIA Air-Freight Corridor
                      </div>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-200">
                      <Plane className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <dl className="mt-5 space-y-3.5 text-sm">
                    <div className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3.5 py-2.5 border border-white/10">
                      <dt className="text-emerald-100/75 text-xs">Primary Origin</dt>
                      <dd className="font-semibold text-white">Nairobi, Kenya (JKIA)</dd>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3.5 py-2.5 border border-white/10">
                      <dt className="text-emerald-100/75 text-xs">Dispatch Cadence</dt>
                      <dd className="font-mono font-semibold text-amber-300">Weekly Air Cargo</dd>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3.5 py-2.5 border border-white/10">
                      <dt className="text-emerald-100/75 text-xs">Harvest-to-Airport</dt>
                      <dd className="font-mono font-semibold text-white tabular-nums">24 – 48 Hours</dd>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3.5 py-2.5 border border-white/10">
                      <dt className="text-emerald-100/75 text-xs">Compliance</dt>
                      <dd className="font-semibold text-emerald-300">KEPHIS &middot; eTIMS &middot; AWB</dd>
                    </div>
                  </dl>

                  <div className="mt-5 rounded-xl bg-emerald-950/60 border border-emerald-400/20 p-3.5 text-xs text-emerald-100/85 leading-relaxed">
                    Dedicated packing house, pre-cooling cold rooms, and
                    agronomist sign-off on every airway bill.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="py-18 sm:py-24 bg-[#fafbf8]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
                  <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                  Our Export Range
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                  Freshly Harvested, Export-Packed
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Consistent weekly supply sourced from trusted Kenyan farms,
                  custom-packed in branded boxes, sleeves, or trays to meet buyer
                  specifications.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition shrink-0"
              >
                Request full seasonal spec sheet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((product) => (
                <article
                  key={product.name}
                  className="group flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs hover:border-emerald-400 hover:shadow-md transition"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center rounded-full bg-emerald-50 ring-1 ring-inset ring-emerald-600/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                        {product.category}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-50 text-emerald-700 group-hover:bg-emerald-50 transition">
                        <Sprout className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-emerald-900 transition">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <PackageCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      {product.pack}
                    </span>
                    <span className="font-mono text-slate-600">{product.temp}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Standards */}
        <section id="standards" className="py-18 sm:py-24 bg-white border-y border-stone-200/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
                Why Partner With Takona
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Built for Reliable International Trade
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Every shipment follows a strict three-stage quality, cold-chain,
                and documentation workflow before departure from Nairobi.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {STANDARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="relative rounded-2xl border border-stone-200/90 p-6 sm:p-7 bg-[#fafbf8] hover:border-emerald-300 transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-800 text-white shadow-xs">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-2xl font-bold text-stone-300 select-none">
                        {item.step}
                      </span>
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
        <section id="about" className="relative overflow-hidden py-18 sm:py-24 bg-emerald-950 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50"
          />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                About Takona Agrovista Limited
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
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
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6 backdrop-blur-xs">
                <Award className="h-5 w-5 text-amber-300 mb-3" aria-hidden="true" />
                <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  100%
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-emerald-100/80">
                  Agronomist-Inspected Produce
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6 backdrop-blur-xs">
                <Clock className="h-5 w-5 text-amber-300 mb-3" aria-hidden="true" />
                <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  24–48h
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-emerald-100/80">
                  Farm Harvest to Destination Airport
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6 backdrop-blur-xs">
                <Sprout className="h-5 w-5 text-amber-300 mb-3" aria-hidden="true" />
                <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  8+
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-emerald-100/80">
                  Core Herb &amp; Produce Varieties
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6 backdrop-blur-xs">
                <Plane className="h-5 w-5 text-amber-300 mb-3" aria-hidden="true" />
                <div className="font-mono text-2xl sm:text-3xl font-bold text-white">
                  Weekly
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-emerald-100/80">
                  Scheduled Air Freight Shipments
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-18 sm:py-24 bg-[#fafbf8]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-5 items-start">
            <div className="lg:col-span-2">
              <span className="inline-flex items-center rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
                Get In Touch
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Start an Export Partnership
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Looking for a dependable fresh herb and produce exporter from
                Kenya? Send us your product requirements, target volumes, and
                destination airport.
              </p>

              <div className="mt-8 space-y-3.5 text-sm text-slate-700">
                <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Location
                    </div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      Nairobi, Kenya (JKIA Export Corridor)
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email
                    </div>
                    <a
                      href="mailto:exports@takonaagrovista.com"
                      className="mt-0.5 block font-semibold text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40 rounded"
                    >
                      exports@takonaagrovista.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone
                    </div>
                    <a
                      href="tel:+254700000000"
                      className="mt-0.5 block font-semibold text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40 rounded"
                    >
                      +254 700 000 000
                    </a>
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
      <footer className="border-t border-stone-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="font-medium text-slate-600">
            &copy; {new Date().getFullYear()} Takona Agrovista Limited. All
            rights reserved.
          </div>
          <div>Fresh Kenyan Herbs &amp; Horticultural Exports &middot; Nairobi, Kenya</div>
        </div>
      </footer>
    </div>
  );
}
