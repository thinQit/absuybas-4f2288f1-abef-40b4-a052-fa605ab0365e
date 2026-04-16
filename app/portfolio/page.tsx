"use client";

const Image = "img" as any;
import { motion } from "framer-motion";

import { HoverEffect } from "@/components/ui/effects/HoverEffect";
import { LogoCloud } from "@/components/blocks/LogoCloud";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function PortfolioPage() {
  return (
    <div className="bg-[#13121b] text-white">
      <motion.section {...fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                Portfolio
              </p>
              <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">
                Premium setups, curated end‑to‑end.
              </h1>
              <p className="mt-5 text-[#C9C8D3] leading-relaxed text-base md:text-lg">
                A glimpse into the kinds of builds our customers love—home
                cinema, gaming rooms, and high-performance workspaces.
              </p>
            </div>

            <div className="relative h-72 md:h-[420px] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/product-2.png"
                alt="Gaming and entertainment setup"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...fadeUp} className="py-20 md:py-28 bg-[#1b1b24]">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-10 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
              Project highlights
            </h2>
            <p className="mt-4 max-w-2xl text-[#C9C8D3] leading-relaxed">
              These are example showcases to communicate the premium experience
              and what’s possible with curated bundles.
            </p>
          </div>

          <HoverEffect
            items={[
              {
                title: "Cinematic Living Room",
                description:
                  "OLED display + soundbar + streaming hub—tuned for contrast, clarity, and immersive audio.",
                link: "/contact"
              },
              {
                title: "Creator Desk Upgrade",
                description:
                  "Ultrabook + color-accurate monitor + dock + audio—built for speed and comfort.",
                link: "/contact"
              },
              {
                title: "Next‑Gen Gaming Room",
                description:
                  "Console + high refresh TV/monitor + headset + controller bundle—optimized for low latency.",
                link: "/contact"
              },
              {
                title: "Smart Home Essentials",
                description:
                  "Quiet, efficient appliances with smart control—designed to blend into premium interiors.",
                link: "/contact"
              },
              {
                title: "Travel‑Ready Tech Kit",
                description:
                  "Compact power, premium audio, and protective accessories—curated for frequent flyers.",
                link: "/contact"
              },
              {
                title: "Executive Productivity Stack",
                description:
                  "Laptop + accessories + secure connectivity—built for meetings, mobility, and reliability.",
                link: "/contact"
              }
            ]}
          />
        </div>
      </motion.section>

      <motion.section {...fadeUp} className="py-20 md:py-28 bg-[#13121b]">
        <div className="container mx-auto max-w-7xl px-4">
          <LogoCloud
            headline="Brands and ecosystems we curate for"
            logos={[
              { name: "Brand One", imageUrl: "/images/logo-1.png" },
              { name: "Brand Two", imageUrl: "/images/logo-2.png" },
              { name: "Brand Three", imageUrl: "/images/logo-3.png" },
              { name: "Brand Four", imageUrl: "/images/logo-4.png" },
              { name: "Brand Five", imageUrl: "/images/logo-5.png" }
            ]}
          />
        </div>
      </motion.section>

      <motion.div {...fadeUp}>
        <CTAGlass
          headline="Want a setup like this?"
          description="Tell us your space, budget, and preferences. We’ll curate a premium bundle and delivery plan."
          ctaLabel="Start a Project"
          ctaHref="/contact"
          secondaryCtaLabel="Browse Categories"
          secondaryCtaHref="/services"
        />
      </motion.div>
    </div>
  );
}
