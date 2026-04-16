import type { Metadata } from "next";
import "./globals.css";
import { Manrope } from "next/font/google";

import { NavbarGlass } from "@/components/blocks/NavbarGlass";
import { FooterMultiColumn } from "@/components/blocks/FooterMultiColumn";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Gada Electronics — Premium Global Electronics Store",
  description:
    "Discover curated, world-class electronics: smartphones, laptops, TVs, gaming consoles, home appliances, and accessories—delivered with premium service."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen font-sans bg-[#13121b] text-[#FAFAFA]">
        {/* Navbar must be full width */}
        <div className="fixed top-0 left-0 right-0 w-full z-50">
          <NavbarGlass
            logo="Gada Electronics"
            navItems={[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Pricing", href: "/pricing" },
              { label: "Portfolio", href: "/portfolio" },
              { label: "Contact", href: "/contact" }
            ]}
            ctaLabel="Shop Featured"
            ctaHref="/services"
          />
        </div>

        <main className="pt-20">{children}</main>

        <FooterMultiColumn
          brand="Gada Electronics"
          description="A luxurious, global-scale electronics destination—curated products, premium support, and fast, reliable delivery."
          columns={[
            {
              title: "Shop",
              links: [
                { label: "Smartphones", href: "/services" },
                { label: "Laptops", href: "/services" },
                { label: "TVs & Home Cinema", href: "/services" },
                { label: "Gaming", href: "/services" },
                { label: "Accessories", href: "/services" }
              ]
            },
            {
              title: "Company",
              links: [
                { label: "About Us", href: "/about" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Contact", href: "/contact" }
              ]
            },
            {
              title: "Support",
              links: [
                { label: "Shipping & Delivery", href: "/contact" },
                { label: "Returns & Warranty", href: "/contact" },
                { label: "FAQ", href: "/contact" }
              ]
            }
          ]}
          copyright="© Gada Electronics. All rights reserved."
        />
      </body>
    </html>
  );
}
