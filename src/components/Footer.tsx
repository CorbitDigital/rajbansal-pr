import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Globe, Facebook, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";
import { EMAIL, PHONE_PRIMARY, PHONE_SECONDARY } from "@/lib/products";

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white/90">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Raj Bansal Agro" width={56} height={56} className="h-14 w-14 rounded-full bg-white p-1" />
            <div>
              <div className="text-lg font-bold">Raj Bansal Agro Pvt. Ltd.</div>
              <div className="text-xs text-white/60">भारत सरकार द्वारा कम्पनी एक्ट के अंतर्गत निबंधित</div>
            </div>
          </div>
          <p className="max-w-md text-sm text-white/70">
            किसानों के लिए आधुनिक कृषि मशीनरी — Power Weeder, Reaper और Mini Tractor उचित मूल्य पर उपलब्ध।
          </p>
          <div className="space-y-1 text-xs text-white/60">
            <div>CIN: U01100JH2022PTC018356</div>
            <div>GST: 20AALCR7343B1ZQ</div>
          </div>
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook" className="rounded-full bg-white/10 p-2 hover:bg-white/20"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="rounded-full bg-white/10 p-2 hover:bg-white/20"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="YouTube" className="rounded-full bg-white/10 p-2 hover:bg-white/20"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/products" className="hover:text-white">Products</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-brand-saffron" /><span>Parsan, Rajdhanwar, Giridih (Jharkhand) 825412</span></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-brand-saffron" /><a href={`tel:${PHONE_PRIMARY}`}>{PHONE_PRIMARY}</a>, <a href={`tel:${PHONE_SECONDARY}`}>{PHONE_SECONDARY}</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-brand-saffron" /><a href={`mailto:${EMAIL}`} className="break-all">{EMAIL}</a></li>
            <li className="flex gap-2"><Globe className="h-4 w-4 shrink-0 text-brand-saffron" />www.rajbansalagro.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-white/50 md:px-6">
          © {new Date().getFullYear()} Raj Bansal Agro Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
