import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { type Product, buildWhatsAppLink, getDiscountedPrice, formatINR, DISCOUNT_PERCENT } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const msg = `Hello Raj Bansal Agro, I want enquiry for ${product.name}.\nName: \nPhone: \nVillage: `;
  const discounted = product.mrp ? getDiscountedPrice(product.mrp) : null;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-glow">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 rounded-full bg-brand-red px-3 py-1 text-xs font-semibold text-white shadow-card">
          {product.warranty.split(" ")[0]} Yr Warranty
        </div>
        {product.mrp && (
          <div className="absolute right-3 top-3 rounded-full bg-brand-green px-3 py-1 text-xs font-bold text-white shadow-card">
            {DISCOUNT_PERCENT}% OFF
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-lg font-bold text-foreground">{product.name}</h3>
          <p className="font-hindi text-sm text-brand-red">{product.hindi}</p>
        </div>
        <p className="text-sm text-muted-foreground">{product.tagline}</p>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-foreground/80">
          {product.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-1.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
              {f}
            </li>
          ))}
        </ul>
        {product.mrp && discounted && (
          <div className="flex items-baseline gap-2 rounded-lg bg-secondary/60 px-3 py-2">
            <span className="text-xl font-extrabold text-brand-green">{formatINR(discounted)}</span>
            <span className="text-sm text-muted-foreground line-through">{formatINR(product.mrp)}</span>
            <span className="ml-auto rounded-md bg-brand-red/10 px-2 py-0.5 text-[11px] font-bold text-brand-red">Save {DISCOUNT_PERCENT}%</span>
          </div>
        )}
        <div className="mt-auto flex gap-2 pt-2">
          <Link
            to="/products"
            hash={product.slug}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-brand-green bg-background px-3 py-2.5 text-sm font-semibold text-brand-green transition-colors hover:bg-secondary"
          >
            Details <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={buildWhatsAppLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-whatsapp px-3 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
          >
            <MessageCircle className="h-4 w-4" /> Enquiry
          </a>
        </div>
      </div>
    </article>
  );
}
