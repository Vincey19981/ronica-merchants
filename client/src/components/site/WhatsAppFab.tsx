import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export const WhatsAppFab = () => (
  <a
    href={whatsappUrl("default")}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with Ronica Merchants on WhatsApp"
    title="Chat with Ronica Merchants on WhatsApp"
    className="fixed bottom-6 right-6 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 motion-safe:hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
  >
    <WhatsAppIcon className="h-7 w-7" />
  </a>
);
