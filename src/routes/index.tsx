import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Wrench, ShieldCheck, Truck, IndianRupee, Headphones, Sparkles, MessageCircle, Phone } from "lucide-react";
import heroField from "@/assets/hero-field.jpg";
import { products, buildWhatsAppLink } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raj Bansal Agro Pvt. Ltd. — अब खेती करना हुआ आसान" },
      { name: "description", content: "Honda Power Weeder, Agrineer Reaper, Mini Tractor और कृषि मशीनरी उचित मूल्य पर। Giridih, Jharkhand." },
    ],
  }),
  component: HomePage,
});

const features = [
  { icon: Sparkles, title: "Easy Farming", desc: "आसान संचालन — हर किसान के लिए" },
  { icon: Wrench, title: "Advanced Technology", desc: "नई तकनीक से लैस मशीनें" },
  { icon: ShieldCheck, title: "Strong Build Quality", desc: "मज़बूत और टिकाऊ निर्माण" },
  { icon: Truck, title: "Warranty Support", desc: "1–2 वर्ष की Engine वारंटी" },
  { icon: IndianRupee, title: "Affordable Price", desc: "किसानों के बजट में" },
  { icon: Headphones, title: "Customer Support", desc: "तेज़ सर्विस और सहायता" },
];

function HomePage() {
  const featured = products.slice(0, 6);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <img src={heroField} alt="" width={1920} height={1080} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center md:px-6 md:py-32">
          <div className="animate-fade-up text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium uppercase tracking-wider backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-brand-saffron" /> Trusted Agri Machinery
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-balance md:text-6xl">
              Raj Bansal Agro<br />
              <span className="text-brand-saffron">Pvt. Ltd.</span>
            </h1>
            <p className="font-hindi mt-4 text-2xl font-semibold text-white/95 md:text-3xl">अब खेती करना हुआ आसान</p>
            <p className="mt-4 max-w-xl text-base text-white/80 md:text-lg">
              Power Weeder, Reaper और Mini Tractor — नई तकनीक और नई पहचान के साथ आपके खेत तक।
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-gradient-cta px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105">
                View Products <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={buildWhatsAppLink("Hello Raj Bansal Agro, मुझे आपके products के बारे में जानकारी चाहिए।")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105">
                <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-xs text-white/75">
              <div><span className="block font-bold text-white text-lg">2+</span> Years Warranty</div>
              <div><span className="block font-bold text-white text-lg">100%</span> Genuine Engines</div>
              <div><span className="block font-bold text-white text-lg">All</span> Jharkhand Service</div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md shadow-glow">
              <img src={products[0].image} alt={products[0].name} className="aspect-square w-full rounded-2xl object-cover" loading="eager" />
              <div className="mt-4 rounded-xl bg-white/95 p-4 text-foreground">
                <div className="text-xs uppercase tracking-wider text-brand-green">Featured</div>
                <div className="font-bold">{products[0].name}</div>
                <div className="font-hindi text-xs text-brand-red">{products[0].hindi}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SHORT */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-green">About Us</span>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">किसानों के लिए <span className="text-brand-green">विश्वसनीय साथी</span></h2>
            <p className="font-hindi mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              Raj Bansal Agro Pvt. Ltd. किसानों के लिए आधुनिक कृषि मशीनरी उपलब्ध कराने वाली विश्वसनीय कंपनी है। हम नई तकनीक वाले Power Weeder, Reaper और Mini Tractor मशीन उचित मूल्य पर उपलब्ध कराते हैं।
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs">
              <div className="rounded-lg bg-secondary px-4 py-2">
                <div className="text-muted-foreground">CIN</div>
                <div className="font-mono font-semibold">U01100JH2022PTC018356</div>
              </div>
              <div className="rounded-lg bg-secondary px-4 py-2">
                <div className="text-muted-foreground">GST</div>
                <div className="font-mono font-semibold">20AALCR7343B1ZQ</div>
              </div>
            </div>
            <Link to="/about" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white hover:bg-brand-green-dark">
              Read More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {products.slice(1, 5).map((p, i) => (
              <div key={p.slug} className={`overflow-hidden rounded-2xl bg-card shadow-card ${i % 2 ? "translate-y-6" : ""}`}>
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-green">Our Products</span>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">Featured <span className="text-brand-green">Machinery</span></h2>
            </div>
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:underline">
              View all products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-green">Why Choose Us</span>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">हम क्यों <span className="text-brand-green">खास</span> हैं</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand-green">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-card">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="font-hindi mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-brand" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center text-white md:px-6">
          <span className="font-hindi text-2xl md:text-3xl">आज ही मशीन बुक करें</span>
          <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">Book Your Machine Today at Best Price</h2>
          <p className="max-w-xl text-white/85">Direct WhatsApp enquiry — get instant response from our team.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={buildWhatsAppLink("Hello Raj Bansal Agro, मुझे मशीन book करनी है।")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-4 text-base font-bold text-white shadow-glow transition-transform hover:scale-105">
              <MessageCircle className="h-5 w-5" /> WhatsApp Now
            </a>
            <a href="tel:6202269605" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-base font-bold text-brand-green hover:bg-white/90">
              <Phone className="h-5 w-5" /> Call 6202269605
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
