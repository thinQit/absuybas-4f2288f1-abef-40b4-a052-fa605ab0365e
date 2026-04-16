"use client";

const Image = "img" as any;
import { motion } from "framer-motion";

import { ContactForm } from "@/components/blocks/ContactForm";
import { FAQAccordion } from "@/components/blocks/FAQAccordion";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function ContactPage() {
  return (
    <div className="bg-[#13121b] text-white">
      <motion.section {...fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                Contact
              </p>
              <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">
                Concierge support—fast, clear, premium.
              </h1>
              <p className="mt-5 text-[#C9C8D3] leading-relaxed text-base md:text-lg">
                Ask about availability, bundles, shipping, warranty, or a full
                setup plan. We’ll respond with curated options—not generic
                links.
              </p>
            </div>

            <div className="relative h-72 md:h-[420px] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/product-2.png"
                alt="Premium support and products"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.div {...fadeUp}>
        <ContactForm
          headline="Send a message"
          subheadline="Share what you’re shopping for—budget, preferred brands, and timeline. We’ll curate the best options."
          contactInfo={[
            { icon: "Mail", label: "Email", value: "support@gada-electronics.com" },
            { icon: "Phone", label: "Phone", value: "+1 (000) 000-0000" },
            { icon: "Clock", label: "Hours", value: "Mon–Sun • 9:00–21:00" }
          ]}
        />
      </motion.div>

      <motion.div {...fadeUp}>
        <FAQAccordion
          headline="Support FAQ"
          subheadline="Quick answers for shipping, returns, and premium service."
          items={[
            {
              question: "Do you ship internationally?",
              answer:
                "We support international shipping options depending on destination and product category. Contact us with your location for an exact quote and timeline."
            },
            {
              question: "How do returns work?",
              answer:
                "We provide clear return windows and step-by-step instructions. If you need help, our concierge team will guide you through the process."
            },
            {
              question: "Are products authentic and new?",
              answer:
                "Yes—our catalog is curated through verified sourcing channels with authenticity checks and careful handling."
            },
            {
              question: "Can you help me choose the right product?",
              answer:
                "Absolutely. Tell us your use-case (work, gaming, travel, home cinema) and budget, and we’ll recommend a premium shortlist."
            }
          ]}
        />
      </motion.div>

      <motion.div {...fadeUp}>
        <CTAGlass
          headline="Prefer a curated bundle?"
          description="We can assemble a premium kit (device + accessories) tailored to your needs and budget."
          ctaLabel="Request a Bundle"
          ctaHref="/contact"
          secondaryCtaLabel="Browse Categories"
          secondaryCtaHref="/services"
        />
      </motion.div>
    </div>
  );
}
