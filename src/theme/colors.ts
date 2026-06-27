export type ThemeColors = {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  onPrimary: string;       // text / icons placed on a primary-colored surface
  onPrimaryMuted: string;  // secondary text / icons on a primary-colored surface
  background: string;
  surface: string;
  surfaceVariant: string;
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  border: string;
  divider: string;
  success: string;
  error: string;
  warning: string;
  overlay: string;
};

export const lightColors: ThemeColors = {
  primary: "#2563EB",
  primaryLight: "#60A5FA",
  primaryDark: "#1E40AF",
  onPrimary: "#FFFFFF",
  onPrimaryMuted: "rgba(255, 255, 255, 0.75)",
  background: "#FFFFFF",
  surface: "#F8FAFC",
  surfaceVariant: "#E2E8F0",
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textDisabled: "#94A3B8",
  border: "#CBD5E1",
  divider: "#E2E8F0",
  success: "#16A34A",
  error: "#DC2626",
  warning: "#D97706",
  overlay: "rgba(15, 23, 42, 0.5)",
};

export const darkColors: ThemeColors = {
  primary: "#3B82F6",
  primaryLight: "#60A5FA",
  primaryDark: "#1D4ED8",
  onPrimary: "#FFFFFF",
  onPrimaryMuted: "rgba(255, 255, 255, 0.75)",
  background: "#0B1120",
  surface: "#1E293B",
  surfaceVariant: "#334155",
  textPrimary: "#F8FAFC",
  textSecondary: "#CBD5E1",
  textDisabled: "#64748B",
  border: "#334155",
  divider: "#1E293B",
  success: "#22C55E",
  error: "#EF4444",
  warning: "#F59E0B",
  overlay: "rgba(0, 0, 0, 0.6)",
};
