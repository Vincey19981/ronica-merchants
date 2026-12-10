// Click-to-chat links only. Automated messaging (WhatsApp Business Platform API)
// must run server-side with credentials stored as secrets, never in this file.
export const WHATSAPP_NUMBER = "254104346034"; // E.164 digits, no "+"

export const WA_MESSAGES = {
  default: "Hello Ronica Merchants Limited. I visited your website and would like to enquire about your products and services. Please assist me.",
  general: "Hello Ronica Merchants, I would like to make a general business enquiry.",
  product: "Hello Ronica Merchants, I am interested in your technology and equipment supply solutions. Please share more information.",
  procurement: "Hello Ronica Merchants, I would like to discuss a procurement requirement and request a quotation.",
  project: "Hello Ronica Merchants, I would like to discuss a potential project with your team.",
} as const;

export type WaMessageKey = keyof typeof WA_MESSAGES;

export const whatsappUrl = (key: WaMessageKey = "default") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MESSAGES[key])}`;
