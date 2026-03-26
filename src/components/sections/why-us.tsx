"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Swords, Users, DollarSign, Phone } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { FIRM } from "@/lib/constants";

const reasons = [
  {
    icon: Swords,
    title: "Aggressive Strategy",
    description:
      "We don't settle for less. Our attorneys are known for fighting hard in negotiations and in the courtroom.",
  },
  {
    icon: Users,
    title: "Bilingual Team",
    description:
      "English, Spanish, French, Italian. We communicate in your language to ensure nothing is lost.",
  },
  {
    icon: DollarSign,
    title: "No Win, No Fee",
    description:
      "You pay nothing unless we win. Zero upfront costs. Zero risk. We only get paid when you do.",
  },
];

export function WhyUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const phoneNumber = FIRM.phone.replace(/\D/g, "");

  return (
    <section ref={ref} className="py-20 md:py-28 bg-cream">
      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <SectionLabel variant="light">Why Choose Us</SectionLabel>
          <Heading as="h2" className="text-navy text-3xl md:text-4xl">
            The Difference Is{" "}
            <span className="text-gold italic">How We Fight</span>
          </Heading>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="group bg-white rounded-xl p-8 border-t-[3px] border-gold shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-display text-xl text-navy mb-3">
                  {reason.title}
                </h3>
                <p className="text-navy/70 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Full-width CTA Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <a
            href={`tel:${phoneNumber}`}
            className="block w-full bg-gold hover:bg-gold-light transition-colors rounded-xl p-6 md:p-8 text-center"
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4">
              <Phone className="w-6 h-6 text-navy" />
              <span className="font-display text-navy text-xl md:text-2xl font-bold">
                Ready to Fight? Call Us Free 24/7
              </span>
              <span className="font-display text-navy text-xl md:text-2xl">
                — {FIRM.phone}
              </span>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
