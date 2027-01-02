import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DocuMesh — Multi-Tenant AI Document Intelligence",
  description:
    "Isolate every upload, vector chunk, and AI extraction behind strict tenant boundaries. Built on Next.js, Prisma, Neon PostgreSQL, and Clerk Organizations.",
};

export const viewport: Viewport = {
  themeColor: "#0B0C0E",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`dark ${geist.variable} ${jetbrainsMono.variable}`}
      >
        <body className="min-h-screen bg-[var(--dm-bg)] font-sans text-[var(--dm-text)] antialiased selection:bg-[var(--dm-accent-soft)] selection:text-[var(--dm-text)]">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
