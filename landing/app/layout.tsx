import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Secretária Pluz — O sistema completo para sua clínica",
  description: "Agenda inteligente, CRM, WhatsApp automatizado e secretária virtual com IA. Tudo que sua clínica precisa em uma plataforma.",
  openGraph: {
    title: "Secretária Pluz — O sistema completo para sua clínica",
    description: "Agenda inteligente, CRM, WhatsApp automatizado e secretária virtual com IA. Tudo que sua clínica precisa em uma plataforma.",
    type: "website",
    locale: "pt_BR",
    url: "https://secretariapluz.com.br",
  },
  twitter: {
    card: "summary_large_image",
    title: "Secretária Pluz — O sistema completo para sua clínica",
    description: "Agenda inteligente, CRM, WhatsApp automatizado e secretária virtual com IA. Tudo que sua clínica precisa em uma plataforma.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${plusJakartaSans.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-white text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
