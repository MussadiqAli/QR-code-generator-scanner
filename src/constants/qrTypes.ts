import type { QRType } from "../types/qr";

export const QR_TYPE_CONFIG: Record<
  QRType,
  { icon: string; label: string; color: string }
> = {
  url:     { icon: "globe-outline",         label: "URL",     color: "#3B82F6" },
  wifi:    { icon: "wifi-outline",          label: "Wi-Fi",   color: "#10B981" },
  contact: { icon: "person-outline",        label: "Contact", color: "#8B5CF6" },
  text:    { icon: "document-text-outline", label: "Text",    color: "#F59E0B" },
  email:   { icon: "mail-outline",          label: "Email",   color: "#EF4444" },
  phone:   { icon: "call-outline",          label: "Phone",   color: "#6366F1" },
};
