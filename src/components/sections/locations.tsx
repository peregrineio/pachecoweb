"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { OFFICES } from "@/lib/constants";

export function Locations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-white">
      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <SectionLabel variant="light">Our Locations</SectionLabel>
          <Heading as="h2" className="text-navy text-3xl md:text-4xl">
            We&apos;re Here{" "}
            <span className="text-gold italic">When You Need Us</span>
          </Heading>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl overflow-hidden mb-12 h-[400px] bg-navy/5"
        >
          {/* Google Maps Iframe Placeholder - Houston Centered */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d443086.5772623859!2d-95.68191854999999!3d29.8170038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640b8b4488d8501%3A0xca0d02def365053b!2sHouston%2C%20TX!5e0!3m2!1sen!2sus!4v1711461600000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Pacheco Couceiro Houston Office Location"
            className="grayscale hover:grayscale-0 transition-all duration-500"
          />
        </motion.div>

        {/* Office Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {OFFICES.map((office, index) => (
            <motion.div
              key={office.city}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className={`p-6 rounded-xl bg-cream ${
                office.isPrimary
                  ? "border-2 border-gold ring-2 ring-gold/20"
                  : "border border-navy/10"
              }`}
            >
              {/* Primary Badge */}
              {office.isPrimary && (
                <span className="inline-block px-3 py-1 text-xs font-semibold text-navy bg-gold/20 rounded-full mb-4">
                  PRIMARY OFFICE
                </span>
              )}

              {/* City */}
              <h3 className="font-display text-xl text-navy mb-3">
                {office.city}
              </h3>

              {/* Address */}
              <div className="flex items-start gap-2 text-navy/70 text-sm mb-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-gold" />
                <span>{office.address}</span>
              </div>

              {/* Phone */}
              <a
                href={`tel:${office.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-2 text-gold hover:text-gold-dark transition-colors font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>{office.phone}</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
