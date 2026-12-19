// Tüm sayfaların ortak iskeleti: üst menü ve içerik alanı.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etkinlik Kayıt",
  description: "Etkinlik oluşturma, katılımcı kaydı ve check-in uygulaması",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <header className="site-header">
          <Link href="/" className="site-title">
            <svg
              aria-hidden="true"
              width="34"
              height="34"
              viewBox="0 0 32 32"
              fill="none"
            >
              <rect width="32" height="32" rx="9" fill="var(--primary)" />
              <path
                d="M8 11h16v13H8zM12 8v5m8-5v5m-8 5 3 3 5-5"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
            Etkinlik Kayıt
          </Link>
          <Link href="/events/new" className="button">
            <span aria-hidden="true">+</span> Yeni etkinlik
          </Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
