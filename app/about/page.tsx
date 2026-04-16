"use client";

const Image = "img" as any;
import { motion } from "framer-motion";

import { StatsCounter } from "@/components/blocks/StatsCounter";
import { TeamGrid } from "@/components/blocks/TeamGrid";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function AboutPage() {
  return (
    <div className="bg-[#13121b] text-white">
      <motion.section {...fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                About Gada Electronics
              </p>
              <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">
                A global showroom—built for modern buyers.
              </h1>
              <p className="mt-5 text-[#C9C8D3] leading-relaxed text-base md:text-lg">
                Gada Electronics curates premium devices from around the world.
                Our promise is simple: fewer distractions, better choices, and a
                luxury-grade experience from discovery to delivery.
              </p>
            </div>

            <div className="relative h-72 md:h-[420px] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/hero.png"
                alt="Premium electronics showroom"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.div {...fadeUp}>
        <StatsCounter
          stats={[
            { label: "Premium Categories", value: "6" },
            { label: "Products Curated", value: "500+" },
            { label: "Countries Sourced", value: "40+" },
            { label: "Support Coverage", value: "7 days" }
          ]}
          bgColor="bg-[#1b1b24] text-white"
        />
      </motion.div>

      <motion.div {...fadeUp}>
        <TeamGrid
          headline="The people behind the curation"
          subheadline="A team focused on product integrity, premium service, and a seamless buying experience."
          members={[
            {
              name: "Store Director",
              title: "Customer Experience",
              bio: "Designs a luxury retail journey—online and in-store—built on clarity and trust.",
              imageUrl: "/images/team-1.png"
            },
            {
              name: "Head of Sourcing",
              title: "Global Partnerships",
              bio: "Builds verified supply channels to ensure authenticity and consistent availability.",
              imageUrl: "/images/team-2.png"
            },
            {
              name: "Support Lead",
              title: "Concierge & Warranty",
              bio: "Ensures fast resolutions, clear policies, and premium post-purchase care.",
              imageUrl: "/images/team-2.png"
            }
          ]}
        />
      </motion.div>

      <motion.div {...fadeUp}>
        <CTAGlass
          headline="Want a curated recommendation?"
          description="Tell us your budget and use-case. We’ll match you with the right device and accessories—fast."
          ctaLabel="Contact Concierge"
          ctaHref="/contact"
          secondaryCtaLabel="Browse Categories"
          secondaryCtaHref="/services"
        />
      </motion.div>
    </div>
  );
}
