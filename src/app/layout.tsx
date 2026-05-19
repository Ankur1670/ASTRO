import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./global.scss";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BootstrapClient from "@/components/BootstrapClient";
import { Manrope } from "next/font/google";
export const metadata: Metadata = {
  title: "ASTRO 2026",
  description: "Online Meeting Platform built with Next.js",
};
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={manrope.className} suppressHydrationWarning>

        <BootstrapClient />


        <Navbar />


        <main className="main-content">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
