import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IB/PE Career Roadmap",
  description:
    "A vertical timeline roadmap for investment banking and private equity career preparation.",
  openGraph: {
    title: "IB/PE Career Roadmap",
    description: "BBA → Investment Banking → Private Equity",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen antialiased`}>
        <ThemeProvider>
          <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-200">
                  Career roadmap
                </p>
                <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                  IB/PE Career Roadmap
                </h1>
              </div>
              <ThemeToggle />
            </div>
          </header>
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
