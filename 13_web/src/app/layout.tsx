import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title: "La Hija de la Carnicera | Smash Burgers Daimús",
  description:
    "Auténticas Smash Burgers en Playa de Daimús. Carne premium e ingredientes frescos.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.variable} ${bebas.variable} relative overflow-x-hidden bg-[#050505] text-white antialiased`}
      >
        {/* Glow superior */}
        <div className="pointer-events-none fixed inset-0 -z-20">
          <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-red-700/10 blur-[220px]" />

          <div className="absolute left-[-150px] top-[35%] h-[450px] w-[450px] rounded-full bg-orange-500/5 blur-[180px]" />

          <div className="absolute right-[-150px] bottom-0 h-[500px] w-[500px] rounded-full bg-red-600/5 blur-[200px]" />
        </div>

        {/* Textura */}
        <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.035] bg-[url('/noise.png')]" />

        {children}
      </body>
    </html>
  );
}