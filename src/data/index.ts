import type { HistoryItem } from "../types/qr";

// All app-wide hardcoded / seed data lives here.
// MOCK_HISTORY is temporary — replaced by the Redux + MMKV history slice in a later step.
export const MOCK_HISTORY: HistoryItem[] = [
  {
    id: "1",
    type: "url",
    content: "https://github.com/MussadiqAli",
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
    mode: "scanned",
  },
  {
    id: "2",
    type: "wifi",
    content: "MyHomeNetwork",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    mode: "scanned",
  },
  {
    id: "3",
    type: "text",
    content: "Hello World! This is a test QR code.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    mode: "created",
  },
  {
    id: "4",
    type: "email",
    content: "contact@example.com",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    mode: "scanned",
  },
  {
    id: "5",
    type: "phone",
    content: "+1 (555) 123-4567",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    mode: "created",
  },
];
