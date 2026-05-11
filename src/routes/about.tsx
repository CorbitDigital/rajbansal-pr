import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Eye, HeartHandshake, Award, MapPin, ArrowRight } from "lucide-react";
import heroField from "@/assets/hero-field.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Raj Bansal Agro Pvt. Ltd." },
      { name: "description", content: "Learn about Raj Bansal Agro — a Jharkhand-based agriculture machinery company empowering Indian farmers with modern Power Weeders, Reapers and Mini Tractors." },
      { property: "og:title", content: "About Raj Bansal Agro Pvt. Ltd." },
      { property: "og:description", content: "Empowering farmers with modern, affordable agriculture machinery from Giridih, Jharkhand." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={heroField} alt="" width={1920} height={1080} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-white md:px-6 md:py-28">
          <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium uppercase tracking-wider backdrop-blur">About Us</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">Empowering Farmers with <span className="text-brand-saffron">Modern Machinery</span></h1>
          <p className="font-hindi mt-4 max-w-2xl text-lg text-white/90">किसानों की मेहनत आसान बनाना ही हमारा मिशन है</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-green">Our Story</span>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">From Jharkhand, <span className="text-brand-green">For India</span></h2>
            <p className="mt-5 text-muted-foreground">
              Raj Bansal Agro Pvt. Ltd. is a Government of India registered company, committed to bringing world-class agriculture machinery to Indian farmers at affordable prices.
            </p>
            <p className="font-hindi mt-3 text-muted-foreground">
              हमारी कंपनी झारखंड के गिरीडीह से शुरू होकर पूरे भारत के किसानों तक नई तकनीक की मशीनें पहुँचा रही है — Honda Power Weeder, Agrineer Reaper, Kama Engine Mini Tractor और भी बहुत कुछ।
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-4 shadow-card">
                <div className="text-xs text-muted-foreground">CIN Number</div>
                <div className="font-mono text-sm font-bold">U01100JH2022PTC018356</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 shadow-card">
                <div className="text-xs text-muted-foreground">GST Number</div>
                <div className="font-mono text-sm font-bold">20AALCR7343B1ZQ</div>
              </div>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm">
              <MapPin className="h-4 w-4 text-brand-red" /> Parsan, Rajdhanwar, Giridih (Jharkhand) 825412
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Target, title: "Mission", text: "Affordable, durable machinery in every farmer's hand." },
              { icon: Eye, title: "Vision", text: "India का हर किसान आधुनिक तकनीक से सशक्त हो।" },
              { icon: HeartHandshake, title: "Farmer First", text: "Honest pricing, genuine parts, on-time service." },
              { icon: Award, title: "Trust & Quality", text: "Govt. registered. Genuine Honda, Kama, Agrineer engines." },
            ].map((b) => (
              <div key={b.title} className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-brand text-white">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-bold">{b.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-brand py-16 text-white md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
          <h2 className="text-3xl font-bold md:text-4xl">Ready to upgrade your farm?</h2>
          <p className="font-hindi mt-3 text-white/85">हमसे जुड़िए और आधुनिक खेती की शुरुआत कीजिए।</p>
          <Link to="/products" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-green hover:bg-white/90">
            Explore Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
