/**
 * Central configuration for Burmonte educational trading website.
 * Replace `whatsappNumber` and `contactEmail` with live details before launch.
 */
export interface BurmonteConfig {
  brandName: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  derivAffiliateUrl: string;
  contactEmail: string;
  companyLocation: string;
}

export const BURMONTE_CONFIG: BurmonteConfig = {
  brandName: "Burmonte Academy",
  // Digits only with country code (e.g., "18765550199"). Replace WHATSAPP_NUMBER before going live.
  whatsappNumber: "WHATSAPP_NUMBER",
  whatsappDefaultMessage:
    "Hi Burmonte team! I visited your site and would like free Deriv trading education resources and guidance on getting started with a demo account.",
  derivAffiliateUrl: "https://t.deriv.link?t=EUKAYZS4EX2A",
  // Replace with a monitored domain email before launch.
  contactEmail: "hello@burmonte.com",
  companyLocation: "Kingston, Jamaica · Global Online Education",
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? BURMONTE_CONFIG.whatsappDefaultMessage,
  );
  return `https://wa.me/${BURMONTE_CONFIG.whatsappNumber}?text=${message}`;
}
