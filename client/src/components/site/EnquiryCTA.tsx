import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl, type WaMessageKey } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export const EnquiryCTA = ({ title = "Have a project or requirement in mind?", text = "Tell us about your organisation and the challenge you are working on. We will respond with a clear next step.", whatsapp = "general" }: { title?: string; text?: string; whatsapp?: WaMessageKey }) => (
  <section className="bg-surface">
    <div className="container-wide section-pad">
      <div className="relative overflow-hidden rounded-sm bg-primary px-8 py-14 text-primary-foreground md:px-16">
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium md:text-4xl">{title}</h2>
            <p className="mt-4 text-primary-foreground/75">{text}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg"><Link to="/contact">Start an enquiry <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="mr-2 h-4 w-4" /> Chat on WhatsApp</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);
