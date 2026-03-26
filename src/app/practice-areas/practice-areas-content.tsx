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
  ArrowRight,
  Phone,
} from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { GoldButton } from "@/components/ui/gold-button";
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
  "car-accident":
    "From minor collisions to catastrophic crashes, we fight for maximum compensation for car accident victims.",
  "truck-accident":
    "18-wheeler accidents require specialized knowledge. We know FMCSA regulations and hold trucking companies accountable.",
  "motorcycle-accident":
    "Bikers deserve aggressive representation. We fight the bias against motorcyclists and win.",
  "slip-and-fall":
    "Property owners must maintain safe premises. We hold negligent property owners accountable.",
  "wrongful-death":
    "Compassionate representation for families who have lost loved ones due to negligence.",
  "medical-malpractice":
    "When healthcare providers fail, we pursue accountability and compensation for victims.",
  "workplace-injury":
    "Injured on the job? We help you navigate workers' comp and third-party claims.",
  "dog-bite":
    "Dog attacks can cause serious physical and emotional trauma. We fight for victims.",
  "nursing-home-abuse":
    "Protecting our elderly from neglect and abuse in nursing facilities.",
  "defective-product":
    "Dangerous products harm consumers. We take action against manufacturers.",
  "boating-accident":
    "Maritime injuries require specialized knowledge. We handle boat and jet ski accidents.",
  "birth-injury":
    "When medical negligence harms newborns and mothers, we fight for justice.",
};

export function PracticeAreasIndexContent() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-100px" });

  const phoneNumber = FIRM.phone.replace(/\D/g, "");

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-16 md:pt-40 md:pb-20 bg-navy">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <SectionLabel>What We Handle</SectionLabel>
            <Heading as="h1" className="text-white text-4xl md:text-5xl mb-6">
              Houston Personal Injury{" "}
              <span className="text-gold italic">Practice Areas</span>
            </Heading>
            <p className="text-cream/70 text-lg leading-relaxed">
              From car accidents to wrongful death, our attorneys fight for
              injury victims across Houston. No win, no fee.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section ref={gridRef} className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRACTICE_AREAS.map((area, index) => {
              const Icon = iconMap[area.icon] || AlertTriangle;
              const description = areaDescriptions[area.slug] || "";

              return (
                <motion.div
                  key={area.slug}
                  initial={{ opacity: 0, y: 30 }}
                  animate={gridInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="group block h-full bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all border-l-4 border-transparent hover:border-gold"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                      <Icon className="w-7 h-7 text-gold" />
                    </div>
                    <h2 className="font-display text-navy text-xl mb-3 group-hover:text-gold transition-colors">
                      {area.en}
                    </h2>
                    <p className="text-navy/60 text-sm leading-relaxed mb-4">
                      {description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-gold text-sm font-medium">
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy">
        <div className="container-site text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Heading as="h2" className="text-white text-3xl md:text-4xl mb-6">
              Not Sure Which Applies to{" "}
              <span className="text-gold italic">Your Case?</span>
            </Heading>
            <p className="text-cream/70 mb-8 max-w-2xl mx-auto">
              Our team is available 24/7 to review your situation and determine
              the best path forward. Call us or fill out our form for a free
              case review.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GoldButton href="/free-consultation" showArrow>
                Free Case Review
              </GoldButton>
              <a
                href={`tel:${phoneNumber}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-cream/30 text-cream rounded-lg hover:bg-white/5 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {FIRM.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
