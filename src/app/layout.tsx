import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";



export const metadata: Metadata = {
  title: "Research Distiller",
  description: "Making academic knowledge accessible to everyone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
