import { AppThemeProvider } from "../providers/ThemeProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <AppThemeProvider>{children}</AppThemeProvider>;
}
