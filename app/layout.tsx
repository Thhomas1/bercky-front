import type { Metadata } from "next";
import { Figtree, Gabarito, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "./lib/utils";
import Providers from "./providers";
import { Toaster } from "sonner";

const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
});

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bercky",
  description: "Gracias Martin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        gabarito.variable,
        figtree.variable,
        geistMono.variable,
      )}
    >
      <head>
        {/* Chrome fires this once, before React loads: stash it for InstallNudge */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__installPrompt=e})`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
