import { useContext } from "react";
import { ThemeProviderContext } from "@/components/ThemeProvider";

// This hook is just an alias to maintain consistency with the existing ThemeProvider
// The actual theme logic is already implemented in ThemeProvider component
export function useTheme() {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

// Re-export the ThemeProvider for convenience
export { ThemeProvider } from "@/components/ThemeProvider";
