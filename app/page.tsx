"use client";

const Image = "img" as any;
import { motion } from "framer-motion";

import { HeroBeams } from "@/components/blocks/HeroBeams";
import { BentoGrid } from "@/components/ui/effects/BentoGrid";
import { HoverEffect } from "@/components/ui/effects/HoverEffect";
import { FeaturesCards3D } from "@/components/blocks/FeaturesCards3D";
import { LogoCloud } from "@/components/blocks/LogoCloud";
import { TestimonialsAnimated } from "@/components/blocks/TestimonialsAnimated";
import { StatsCounter } from "@/components/blocks/StatsCounter";
import { CTAGlass } from "@/components/blocks/CTAGlass";
import { TracingBeam } from "@/components/ui/effects/TracingBeam";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function HomePage() {
  return (
    <div className="bg-[#13121b] text-[#FAFAFA]">
      {/* HERO (mandatory) */}
      <section className="relative overflow-hidden">
        {/* Background image requirement */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Gada Electronics premium showroom"
            fill
            priority
            className="object-cover"
          />
          {/* Dark overlay for white hero text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
        </div>

        <div className="relative">
          <HeroBeams
            headline="World‑Class Tech."
            highlightText="Curated. Delivered."
            subheadline="A luxurious global electronics store—flagship devices, studio-grade displays, and next-gen gaming—backed by premium support and fast fulfillment."
            primaryCta={{ label: "Explore Categories", href: "/services" }}
            secondaryCta={{ label: "View Portfolio", href: "/portfolio" }}
          />
        </div>
      </section>

      <TracingBeam>
        {/* Category Discovery */}
        <motion.section {...fadeUp} className="py-20 md:py-28 bg-[#13121b]">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mb-10 md:mb-12">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                Curated Categories
              </p>
              <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-white">
                Discover global electronics—selected like art.
              </h2>
              <p className="mt-4 max-w-2xl text-base md:text-lg text-[#C9C8D3] leading-relaxed">
                From pocket powerhouses to cinematic living rooms—shop by intent,
                not by noise.
              </p>
            </div>

            <BentoGrid className="max-w-7xl">
              {/* Using simple children blocks to avoid inventing new components */}
              <div className="glass rounded-2xl p-6 md:p-8 md:col-span-2">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                      Smartphones
                    </p>
                    <h3 className="mt-2 text-2xl md:text-3xl font-semibold text-white">
                      Flagship performance, refined design
                    </h3>
                    <p className="mt-3 text-[#C9C8D3] leading-relaxed">
                      Premium cameras, all‑day battery, and ultra‑bright displays.
                    </p>
                  </div>
                  <div className="relative h-20 w-28 md:h-24 md:w-36 shrink-0">
                    <Image
                      src="/images/product-1.png"
                      alt="Featured smartphone"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                  Laptops
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Studio‑grade mobility
                </h3>
                <p className="mt-3 text-[#C9C8D3] leading-relaxed">
                  Thin, quiet, and powerful—built for creators and executives.
                </p>
                <div className="relative mt-6 h-24 w-full">
                  <Image
                    src="/images/product-2.png"
                    alt="Featured laptop"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="glass rounded-2xl p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                  TVs & Home Cinema
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Cinematic contrast
                </h3>
                <p className="mt-3 text-[#C9C8D3] leading-relaxed">
                  OLED brilliance, immersive audio, and smart streaming.
                </p>
                <div className="relative mt-6 h-24 w-full">
                  <Image
                    src="/images/product-3.png"
                    alt="Featured TV"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="glass rounded-2xl p-6 md:p-8 md:col-span-2">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                      Gaming & Consoles
                    </p>
                    <h3 className="mt-2 text-2xl md:text-3xl font-semibold text-white">
                      Next‑gen speed, zero compromise
                    </h3>
                    <p className="mt-3 text-[#C9C8D3] leading-relaxed">
                      High refresh displays, low latency accessories, and
                      console bundles.
                    </p>
                  </div>
                  <div className="relative h-20 w-28 md:h-24 md:w-36 shrink-0">
                    <Image
                      src="/images/product-1.png"
                      alt="Featured gaming console"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                  Home Appliances
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Quiet luxury at home
                </h3>
                <p className="mt-3 text-[#C9C8D3] leading-relaxed">
                  Smart, efficient, and beautifully engineered essentials.
                </p>
                <div className="relative mt-6 h-24 w-full">
                  <Image
                    src="/images/product-2.png"
                    alt="Featured home appliance"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </BentoGrid>
          </div>
        </motion.section>

        {/* Featured products / hover grid */}
        <motion.section {...fadeUp} className="py-20 md:py-28 bg-[#1b1b24]">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                  Featured Picks
                </p>
                <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-white">
                  Premium best‑sellers, ready to ship.
                </h2>
                <p className="mt-4 text-[#C9C8D3] leading-relaxed max-w-xl">
                  High-demand devices and accessories—selected for performance,
                  reliability, and design.
                </p>
              </div>

              {/* Image requirement */}
              <div className="relative h-56 md:h-72 w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/product-1.png"
                  alt="Featured product showcase"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute left-5 bottom-5">
                  <p className="text-white font-semibold">Editor’s Choice Bundle</p>
                  <p className="text-white/80 text-sm">
                    Flagship phone + earbuds + fast charger
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <HoverEffect
                items={[
                  {
                    title: "Apex Smartphone Pro",
                    description:
                      "Pro-grade camera system, ultra-bright display, and premium materials—built for everyday excellence.",
                    link: "/services"
                  },
                  {
                    title: "Lumina Ultrabook X",
                    description:
                      "Silent power for creators: high-performance CPU, color-accurate panel, and all-day battery.",
                    link: "/services"
                  },
                  {
                    title: "Nebula OLED 65”",
                    description:
                      "Deep blacks, cinematic HDR, and smooth motion—your living room, upgraded to a theater.",
                    link: "/services"
                  },
                  {
                    title: "Nova Console Elite",
                    description:
                      "Next-gen performance with low-latency accessories and curated game-ready bundles.",
                    link: "/services"
                  },
                  {
                    title: "AirPure Smart Home",
                    description:
                      "Efficient, quiet appliances designed to blend into premium interiors—smart control included.",
                    link: "/services"
                  },
                  {
                    title: "Signature Accessories",
                    description:
                      "Chargers, cases, audio, and cables—selected for durability and design consistency.",
                    link: "/services"
                  }
                ]}
              />
            </div>
          </div>
        </motion.section>

        {/* Trust + value props */}
        <motion.div {...fadeUp}>
          <FeaturesCards3D
            badge="Premium Assurance"
            headline="Luxury service, engineered reliability."
            subheadline="We build trust with transparent policies, authentic sourcing, and concierge-level support."
            features={[
              {
                icon: "Shield",
                title: "Authenticity Guaranteed",
                description:
                  "Sourced through verified channels with rigorous quality checks—no compromises."
              },
              {
                icon: "Truck",
                title: "Fast, Insured Delivery",
                description:
                  "Tracked shipping with protective packaging designed for high-value electronics."
              },
              {
                icon: "RefreshCcw",
                title: "Easy Returns & Warranty",
                description:
                  "Clear return windows and warranty guidance—handled by a dedicated support team."
              },
              {
                icon: "Headphones",
                title: "Concierge Support",
                description:
                  "Product matching, setup guidance, and post-purchase care—whenever you need it."
              },
              {
                icon: "CreditCard",
                title: "Secure Checkout",
                description:
                  "Encrypted payments and fraud protection—built for confidence at every step."
              },
              {
                icon: "Sparkles",
                title: "Curated Selection",
                description:
                  "A premium catalog that prioritizes performance, design, and long-term value."
              }
            ]}
          />
        </motion.div>

        {/* Social proof */}
        <motion.section {...fadeUp} className="py-20 md:py-28 bg-[#13121b]">
          <div className="container mx-auto max-w-7xl px-4">
            <LogoCloud
              headline="Trusted by teams and households worldwide"
              logos={[
                { name: "Partner One", imageUrl: "/images/logo-1.png" },
                { name: "Partner Two", imageUrl: "/images/logo-2.png" },
                { name: "Partner Three", imageUrl: "/images/logo-3.png" },
                { name: "Partner Four", imageUrl: "/images/logo-4.png" },
                { name: "Partner Five", imageUrl: "/images/logo-5.png" }
              ]}
            />
          </div>
        </motion.section>

        <motion.div {...fadeUp}>
          <TestimonialsAnimated
            headline="A premium store experience—online."
            subheadline="Customers choose Gada Electronics for curation, speed, and support."
            testimonials={[
              {
                quote:
                  "The packaging, delivery speed, and post-purchase support felt like a luxury boutique—exactly what I expect for high-end tech.",
                name: "Customer Review",
                designation: "Verified Buyer",
                src: "/images/testimonial-1.png"
              },
              {
                quote:
                  "They helped me match a laptop and monitor for color work. The recommendations were spot-on and the setup guidance was excellent.",
                name: "Customer Review",
                designation: "Creator",
                src: "/images/testimonial-2.png"
              },
              {
                quote:
                  "Clear warranty guidance and fast resolution. This is how premium retail should feel.",
                name: "Customer Review",
                designation: "Home Office",
                src: "/images/testimonial-3.png"
              }
            ]}
          />
        </motion.div>

        {/* Scale / stats */}
        <motion.div {...fadeUp}>
          <StatsCounter
            stats={[
              { label: "Curated Categories", value: "6" },
              { label: "Avg. Dispatch Time", value: "24h" },
              { label: "Support Availability", value: "7d" },
              { label: "Global Sourcing", value: "40+" }
            ]}
            bgColor="bg-[#1b1b24] text-white"
          />
        </motion.div>

        {/* CTA (mandatory) */}
        <motion.div {...fadeUp}>
          <CTAGlass
            headline="Ready to upgrade your everyday?"
            description="Shop premium electronics with confidence—curated selection, secure checkout, and concierge support."
            ctaLabel="Browse Categories"
            ctaHref="/services"
            secondaryCtaLabel="Contact Concierge"
            secondaryCtaHref="/contact"
          />
        </motion.div>
      </TracingBeam>
    </div>
  );
}
