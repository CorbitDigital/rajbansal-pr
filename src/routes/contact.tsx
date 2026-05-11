import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { EMAIL, PHONE_PRIMARY, PHONE_SECONDARY, buildWhatsAppLink } from "@/lib/products";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Raj Bansal Agro Pvt. Ltd." },
      { name: "description", content: "Contact Raj Bansal Agro for agriculture machinery enquiry. Call 6202269605 or WhatsApp directly. Office at Parsan, Rajdhanwar, Giridih, Jharkhand." },
      { property: "og:title", content: "Contact Raj Bansal Agro" },
      { property: "og:description", content: "Call, WhatsApp or visit our Giridih office for Power Weeder, Reaper and Mini Tractor enquiry." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="bg-gradient-brand py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium uppercase tracking-wider backdrop-blur">Contact Us</span>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Get in Touch</h1>
          <p className="font-hindi mt-3 max-w-2xl text-white/85">हमसे संपर्क करें — हम आपकी सहायता के लिए तैयार हैं</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
        <div className="grid gap-4 md:grid-cols-3">
          <a href={`tel:${PHONE_PRIMARY}`} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand-green">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green text-white">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-bold">Call Now</h3>
            <p className="mt-1 text-sm text-muted-foreground">{PHONE_PRIMARY}</p>
            <p className="text-sm text-muted-foreground">{PHONE_SECONDARY}</p>
          </a>
          <a href={buildWhatsAppLink("Hello Raj Bansal Agro!")} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-whatsapp">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-whatsapp text-white">
              <MessageCircle className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-bold">WhatsApp</h3>
            <p className="mt-1 text-sm text-muted-foreground">Chat with us instantly</p>
          </a>
          <a href={`mailto:${EMAIL}`} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand-red">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-bold">Email</h3>
            <p className="mt-1 break-all text-sm text-muted-foreground">{EMAIL}</p>
          </a>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card lg:col-span-3 md:p-8">
            <h2 className="text-2xl font-bold">Send us an Enquiry</h2>
            <p className="font-hindi mt-1 text-sm text-muted-foreground">फॉर्म भरें — हम WhatsApp पर तुरंत जवाब देंगे</p>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-2">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-brand-red" />
                <div>
                  <h3 className="font-bold">Registered Office</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Parsan, Rajdhanwar, Giridih (Jharkhand) 825412</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 text-brand-green" />
                <div>
                  <h3 className="font-bold">Working Hours</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Mon – Sat: 9:00 AM – 7:00 PM</p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border shadow-card">
              <iframe
                title="Raj Bansal Agro Location"
                src="https://www.google.com/maps?q=24.336215,86.018055&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
