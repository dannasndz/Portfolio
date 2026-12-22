"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  // The theme script only has to run from the server HTML. Marking it as data on
  // the client stops React 19 from warning about a script it will never execute.
  const scriptProps = typeof window === "undefined" ? undefined : { type: "application/json" };

  return (
    <NextThemesProvider scriptProps={scriptProps} {...props}>
      {children}
    </NextThemesProvider>
  );
}
