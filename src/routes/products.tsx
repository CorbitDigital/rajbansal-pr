import { createFileRoute } from "@tanstack/react-router";
import { products, buildWhatsAppLink, getDiscountedPrice, formatINR, DISCOUNT_PERCENT } from "@/lib/products";
import { EnquiryForm } from "@/components/EnquiryForm";
import { MessageCircle, ShieldCheck, Check } from "lucide-react";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Power Weeder, Reaper & Mini Tractor | Raj Bansal Agro" },
      { name: "description", content: "Explore Honda GX200/GX270 Power Weeder, Agrineer Reaper, Kama Engine and Singh Mini Tractor with full specifications and warranty." },
      { property: "og:title", content: "Agriculture Machinery — Raj Bansal Agro" },
      { property: "og:description", content: "Honda Power Weeder, Reaper, Mini Tractor — full catalogue with specs & WhatsApp enquiry." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <section className="bg-gradient-brand py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium uppercase tracking-wider backdrop-blur">Our Products</span>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Agriculture Machinery Catalogue</h1>
          <p className="font-hindi mt-3 max-w-2xl text-white/85">Power Weeder, Reaper और Mini Tractor — नई तकनीक के साथ</p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-2 text-sm font-bold shadow-card">
            🎉 Special Offer — Flat {DISCOUNT_PERCENT}% OFF on all Machines
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
        <div className="space-y-16">
          {products.map((p, idx) => (
            <article key={p.slug} id={p.slug} className="grid scroll-mt-24 gap-8 rounded-3xl border border-border bg-card p-5 shadow-card md:grid-cols-2 md:p-8 lg:gap-12">
              <div className={`relative overflow-hidden rounded-2xl bg-secondary ${idx % 2 ? "md:order-2" : ""}`}>
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-brand-red px-3 py-1.5 text-xs font-semibold text-white shadow-card">
                  <ShieldCheck className="h-3.5 w-3.5" /> {p.warranty}
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold md:text-3xl">{p.name}</h2>
                <p className="font-hindi mt-1 text-lg text-brand-red">{p.hindi}</p>
                <p className="mt-3 text-muted-foreground">{p.tagline}</p>

                {p.mrp && (
                  <div className="mt-4 flex flex-wrap items-baseline gap-3 rounded-xl border border-brand-green/30 bg-secondary/60 px-4 py-3">
                    <span className="text-3xl font-extrabold text-brand-green">{formatINR(getDiscountedPrice(p.mrp))}</span>
                    <span className="text-base text-muted-foreground line-through">{formatINR(p.mrp)}</span>
                    <span className="rounded-md bg-brand-red px-2.5 py-1 text-xs font-bold text-white">{DISCOUNT_PERCENT}% OFF</span>
                    <span className="w-full text-xs text-muted-foreground">*Limited time offer. GST extra as applicable.</span>
                  </div>
                )}

                <div className="mt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-green">Features</h3>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-green">Specifications</h3>
                  <dl className="mt-2 grid gap-x-4 sm:grid-cols-2">
                    {p.specs.map((s) => (
                      <div key={s.label} className="flex justify-between border-b border-dashed border-border py-1.5 text-sm">
                        <dt className="text-muted-foreground">{s.label}</dt>
                        <dd className="font-semibold text-foreground">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <details className="group mt-6 rounded-xl border border-border bg-secondary/40 p-4">
                  <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold">
                    Send Enquiry — {p.name}
                    <MessageCircle className="h-4 w-4 text-whatsapp" />
                  </summary>
                  <div className="mt-4">
                    <EnquiryForm productName={p.name} />
                  </div>
                </details>

                <a
                  href={buildWhatsAppLink(`Hello Raj Bansal Agro, I want enquiry for ${p.name}.\nName: \nPhone: \nVillage: `)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-card transition-transform hover:scale-[1.01] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" /> Send Enquiry on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
