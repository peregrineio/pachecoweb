"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  Car,
  Truck,
  Bike,
  AlertTriangle,
  Heart,
  Stethoscope,
  HardHat,
  Dog,
  Home,
  Package,
  Anchor,
  Baby,
  Phone,
  ArrowRight,
} from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { PRACTICE_AREAS, FIRM } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  car: Car,
  truck: Truck,
  bike: Bike,
  alert: AlertTriangle,
  heart: Heart,
  stethoscope: Stethoscope,
  "hard-hat": HardHat,
  paw: Dog,
  home: Home,
  package: Package,
  anchor: Anchor,
  baby: Baby,
};

const areaDescriptions: Record<string, string> = {
  "car-accident": "Injured in a collision? We fight for maximum compensation.",
  "truck-accident": "18-wheelers cause devastating injuries. We hold them accountable.",
  "motorcycle-accident": "Riders deserve justice. We understand motorcycle cases.",
  "slip-and-fall": "Property owners must maintain safe premises.",
  "wrongful-death": "Compassionate representation for grieving families.",
  "medical-malpractice": "When doctors fail, we pursue accountability.",
  "workplace-injury": "Hurt on the job? Get the benefits you deserve.",
  "dog-bite": "Animal attacks cause trauma. We fight for victims.",
  "nursing-home-abuse": "Protecting our elderly from neglect and abuse.",
  "defective-product": "Dangerous products harm consumers. We take action.",
  "boating-accident": "Maritime injuries require specialized knowledge.",
  "birth-injury": "When negligence harms newborns and mothers.",
};

export function PracticeAreasGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const phoneNumber = FIRM.phone.replace(/\D/g, "");

  return (
    <section ref={ref} className="py-20 md:py-28 bg-navy">
      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <SectionLabel>What We Handle</SectionLabel>
          <Heading as="h2" className="text-white text-3xl md:text-4xl">
            We Fight For{" "}
            <span className="text-gold italic">Victims Of</span>
          </Heading>
        </motion.div>

        {/* Practice Areas Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRACTICE_AREAS.map((area, index) => {
            const Icon = iconMap[area.icon] || AlertTriangle;
            const description = areaDescriptions[area.slug] || "";

            return (
              <motion.div
                key={area.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + index * 0.05,
                }}
              >
                <Link
                  href={`/practice-areas/${area.slug}`}
                  className="group block h-full p-6 rounded-xl bg-white/[0.04] border border-gold/20 hover:border-gold hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg text-white mb-1 group-hover:text-gold transition-colors">
                        {area.en}
                      </h3>
                      <p className="text-cream/60 text-sm leading-relaxed line-clamp-2">
                        {description}
                      </p>
                      <span className="inline-flex items-center gap-1 text-gold text-sm mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        Learn More
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-cream/60 mb-4">
            Not sure which applies to your case?
          </p>
          <a
            href={`tel:${phoneNumber}`}
            className="inline-flex items-center gap-3 text-gold text-xl font-semibold hover:text-gold-light transition-colors"
          >
            <Phone className="w-5 h-5" />
            Call Us Free: {FIRM.phone}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
