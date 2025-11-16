import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Volunpeer",
  description: "Γίνε εθελοντής στην κοινότητά σου, βρες ανθρώπους με τα ίδια ενδιαφέροντα και πρόσφερε πίσω!"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          <div className="min-h-screen bg-gradient-to-br from-[#07d195]/20 via-[#2563eb]/10 to-[#07d195]/25">
            <div className="w-full flex justify-center px-4 pt-5 pb-3">
              <span className="ml-2 text-xl md:text-3xl uppercase tracking-[0.35em] md:tracking-[0.8em] font-light text-[#0f172a] px-2 text-center">
                Volunpeer
              </span>
            </div>
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
