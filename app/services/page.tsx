"use client";

const Image = "img" as any;
import { motion } from "framer-motion";

import { HoverEffect } from "@/components/ui/effects/HoverEffect";
import { FeaturesCards3D } from "@/components/blocks/FeaturesCards3D";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function ServicesPage() {
  return (
    <div className="bg-[#13121b] text-white">
      <motion.section {...fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                Shop Categories
              </p>
              <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">
                Everything electronics—curated, premium, global.
              </h1>
              <p className="mt-5 text-[#C9C8D3] leading-relaxed text-base md:text-lg">
                Explore smartphones, laptops, TVs, gaming consoles, home
                appliances, and accessories. Each category is selected to feel
                like a luxury showroom—clean, confident, and conversion-ready.
              </p>
            </div>

            <div className="relative h-72 md:h-[420px] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/product-2.png"
                alt="Curated electronics collection"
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
              Global categories
            </h2>
            <p className="mt-4 max-w-2xl text-[#C9C8D3] leading-relaxed">
              Shop by intent—work, play, home, travel, and gifting.
            </p>
          </div>

          <HoverEffect
            items={[
              {
                title: "Smartphones",
                description:
                  "Flagship cameras, premium materials, and all-day battery—paired with curated accessories.",
                link: "/services"
              },
              {
                title: "Laptops",
                description:
                  "Ultrabooks, creator machines, and performance workstations—selected for long-term value.",
                link: "/services"
              },
              {
                title: "TVs & Home Cinema",
                description:
                  "OLED/QLED displays, soundbars, and streaming—built for cinematic living rooms.",
                link: "/services"
              },
              {
                title: "Gaming Consoles",
                description:
                  "Next-gen consoles, controllers, headsets, and display upgrades for low-latency play.",
                link: "/services"
              },
              {
                title: "Home Appliances",
                description:
                  "Smart, efficient appliances designed to elevate everyday routines with quiet luxury.",
                link: "/services"
              },
              {
                title: "Accessories",
                description:
                  "Chargers, cases, audio, cables, and hubs—durable, premium, and design-consistent.",
                link: "/services"
              }
            ]}
          />
        </div>
      </motion.section>

      <motion.div {...fadeUp}>
        <FeaturesCards3D
          badge="Concierge Services"
          headline="More than a store—your tech partner."
          subheadline="Premium services that make buying (and owning) electronics effortless."
          features={[
            {
              icon: "Sparkles",
              title: "Personalized Recommendations",
              description:
                "Tell us your budget and use-case. We’ll curate the best options—fast."
            },
            {
              icon: "Package",
              title: "Premium Packaging",
              description:
                "Protective, gift-ready packaging for high-value electronics."
            },
            {
              icon: "Wrench",
              title: "Setup Guidance",
              description:
                "From device migration to home cinema tuning—get expert help."
            },
            {
              icon: "Shield",
              title: "Warranty Navigation",
              description:
                "Clear coverage, simple steps, and support that stays with you."
            },
            {
              icon: "Truck",
              title: "Fast Dispatch",
              description:
                "Quick processing with tracked, insured delivery options."
            },
            {
              icon: "Headphones",
              title: "Dedicated Support",
              description:
                "Concierge-level assistance for pre-sales and post-purchase care."
            }
          ]}
        />
      </motion.div>

      <motion.div {...fadeUp}>
        <CTAGlass
          headline="Build your perfect setup"
          description="From phone + audio to full home cinema—shop categories or ask for a curated bundle."
          ctaLabel="Contact Concierge"
          ctaHref="/contact"
          secondaryCtaLabel="View Pricing"
          secondaryCtaHref="/pricing"
        />
      </motion.div>
    </div>
  );
}
