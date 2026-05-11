import { useState } from "react";
import { z } from "zod";
import { buildWhatsAppLink } from "@/lib/products";
import { Send } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/, "Enter a valid phone"),
  village: z.string().trim().min(2, "Enter your village/city").max(80),
  productName: z.string().trim().max(120),
});

export function EnquiryForm({ productName, compact = false }: { productName?: string; compact?: boolean }) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const result = schema.safeParse({
      name: fd.get("name"),
      phone: fd.get("phone"),
      village: fd.get("village"),
      productName: productName ?? fd.get("productName") ?? "",
    });
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const i of result.error.issues) errs[i.path[0] as string] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const d = result.data;
    const msg = `Hello Raj Bansal Agro, I want enquiry for ${d.productName || "your products"}.\nName: ${d.name}\nPhone: ${d.phone}\nVillage: ${d.village}`;
    window.open(buildWhatsAppLink(msg), "_blank", "noopener,noreferrer");
  }

  const inputCls = "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand-green focus:ring-2 focus:ring-brand-green/20";

  return (
    <form onSubmit={onSubmit} className={`grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
      <div>
        <input name="name" placeholder="Your Name *" className={inputCls} maxLength={80} />
        {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
      </div>
      <div>
        <input name="phone" placeholder="Phone Number *" className={inputCls} maxLength={15} />
        {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
      </div>
      <div className={compact ? "" : "sm:col-span-2"}>
        <input name="village" placeholder="Village / City *" className={inputCls} maxLength={80} />
        {errors.village && <p className="mt-1 text-xs text-destructive">{errors.village}</p>}
      </div>
      {!productName && (
        <div className={compact ? "" : "sm:col-span-2"}>
          <input name="productName" placeholder="Product of Interest" className={inputCls} maxLength={120} />
        </div>
      )}
      <button
        type="submit"
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-card transition-transform hover:scale-[1.02] ${compact ? "" : "sm:col-span-2"}`}
      >
        <Send className="h-4 w-4" /> Send Enquiry on WhatsApp
      </button>
    </form>
  );
}
