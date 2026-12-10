import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { fontVariables } from "@/lib/fonts";
import { themeInitScript } from "@/lib/theme";

export const metadata: Metadata = {
  title: "FourierLearn",
  description: "Narrated, animated O-Level maths lessons.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the theme script sets data-theme before React hydrates, so the
    // server and client markup differ on that one attribute by design. fontVariables exposes
    // --font-sans / --font-display / --font-math for the whole app.
    <html lang="en" className={`h-full antialiased ${fontVariables}`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>
          <Providers>{children}</Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
