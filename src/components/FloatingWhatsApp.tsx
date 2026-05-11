import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/products";

export function FloatingWhatsApp({ message = "Hello Raj Bansal Agro, I want to enquire about your products." }: { message?: string }) {
  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-glow transition-transform hover:scale-110 animate-float"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-30" />
      <MessageCircle className="relative h-7 w-7" />
    </a>
  );
}
