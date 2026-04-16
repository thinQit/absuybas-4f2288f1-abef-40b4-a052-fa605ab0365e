"use client";

const Image = "img" as any;
import { motion } from "framer-motion";

import { PricingTable } from "@/components/blocks/PricingTable";
import { FAQAccordion } from "@/components/blocks/FAQAccordion";
import { CTAGlass } from "@/components/blocks/CTAGlass";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function PricingPage() {
  return (
    <div className="bg-[#13121b] text-white">
      <motion.section {...fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9C8D3]">
                Premium Plans
              </p>
              <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">
                Concierge support—on your terms.
              </h1>
              <p className="mt-5 text-[#C9C8D3] leading-relaxed text-base md:text-lg">
                Choose a premium support tier for setup assistance, priority
                responses, and curated recommendations—ideal for busy
                professionals and large households.
              </p>
            </div>

            <div className="relative h-72 md:h-[420px] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/product-3.png"
                alt="Premium home cinema"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.div {...fadeUp}>
        <PricingTable
          headline="Support & setup pricing"
          subheadline="Transparent tiers designed for premium ownership—before and after checkout."
          tiers={[
            {
              name: "Essential",
              price: "$0",
              period: "included",
              description: "Standard support for every purchase.",
              features: [
                "Order tracking & delivery updates",
                "Basic troubleshooting guidance",
                "Returns & warranty instructions",
                "Email support"
              ],
              ctaLabel: "Shop Categories",
              ctaHref: "/services"
            },
            {
              name: "Concierge",
              price: "$49",
              period: "per order",
              description: "White-glove help for your next upgrade.",
              features: [
                "Personalized product matching",
                "Accessory bundle recommendations",
                "Priority support response",
                "Setup checklist & migration tips"
              ],
              ctaLabel: "Get Concierge",
              ctaHref: "/contact",
              highlighted: true
            },
            {
              name: "Signature",
              price: "$149",
              period: "per project",
              description: "For full setups: home cinema, office, or gaming rooms.",
              features: [
                "End-to-end setup plan",
                "Display/audio optimization guidance",
                "Multi-device ecosystem recommendations",
                "Priority escalation & follow-up"
              ],
              ctaLabel: "Plan My Setup",
              ctaHref: "/contact"
            }
          ]}
        />
      </motion.div>

      <motion.div {...fadeUp}>
        <FAQAccordion
          headline="Pricing FAQ"
          subheadline="Everything you need to know before you choose a support tier."
          items={[
            {
              question: "Do I need a plan to buy products?",
              answer:
                "No. You can shop normally. Plans are optional and designed for premium guidance and priority support."
            },
            {
              question: "What’s included in Concierge vs. Signature?",
              answer:
                "Concierge is best for a single purchase decision and setup checklist. Signature is for multi-device projects like home cinema or office builds with optimization guidance."
            },
            {
              question: "Can I add a plan after purchase?",
              answer:
                "Yes. Contact us with your order details and we’ll recommend the best tier for your setup."
            },
            {
              question: "Do you offer business or bulk support?",
              answer:
                "Yes. For large orders or office rollouts, contact us for a tailored plan and fulfillment timeline."
            }
          ]}
        />
      </motion.div>

      <motion.div {...fadeUp}>
        <CTAGlass
          headline="Not sure what to choose?"
          description="Tell us what you’re building—home cinema, gaming, or productivity—and we’ll recommend the right tier."
          ctaLabel="Talk to Concierge"
          ctaHref="/contact"
          secondaryCtaLabel="Browse Categories"
          secondaryCtaHref="/services"
        />
      </motion.div>
    </div>
  );
}
