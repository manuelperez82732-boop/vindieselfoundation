import type { Metadata } from "next";
import { Inter, Lora, Alex_Brush } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const lora = Lora({ subsets: ["latin"], variable: "--font-serif" });
// Cargamos la fuente de firma estilo manuscrita
const signature = Alex_Brush({ weight: "400", subsets: ["latin"], variable: "--font-signature" });

export const metadata: Metadata = {
  title: "Fundación Esperanza y Futuro",
  description: "Building a brighter tomorrow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${lora.variable} ${signature.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}