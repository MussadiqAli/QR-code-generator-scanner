export type QRType = "url" | "wifi" | "contact" | "text" | "email" | "phone";

export type HistoryItem = {
  id: string;
  type: QRType;
  content: string;
  timestamp: Date;
  mode: "scanned" | "created";
};
