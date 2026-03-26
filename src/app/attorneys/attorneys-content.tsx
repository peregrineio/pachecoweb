"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { GraduationCap, Scale, Globe, ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { GoldButton } from "@/components/ui/gold-button";
import { ATTORNEYS } from "@/lib/constants";

export function AttorneysPageContent() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const attorneysRef = useRef(null);
  const attorneysInView = useInView(attorneysRef, { once: true, margin: "-100px" });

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
            <SectionLabel>Our Legal Team</SectionLabel>
            <Heading as="h1" className="text-white text-4xl md:text-5xl mb-6">
              Meet the Attorneys{" "}
              <span className="text-gold italic">Fighting For You</span>
            </Heading>
            <p className="text-cream/70 text-lg leading-relaxed">
              Licensed in Texas and New York. Fluent in English, Spanish, French,
              and Italian. Ready to fight for maximum compensation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Attorneys Section */}
      <section ref={attorneysRef} className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <div className="space-y-12">
            {ATTORNEYS.map((attorney, index) => (
              <motion.div
                key={attorney.name}
                initial={{ opacity: 0, y: 50 }}
                animate={attorneysInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="grid lg:grid-cols-[300px_1fr] gap-0">
                  {/* Left: Photo Placeholder */}
                  <div className="bg-navy p-8 lg:p-12 flex flex-col items-center justify-center">
                    {/* Initials Circle */}
                    <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-gold/20 border-4 border-gold flex items-center justify-center mb-6">
                      <span className="font-display text-5xl lg:text-6xl text-gold font-bold">
                        {attorney.initials}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl text-white text-center mb-2">
                      {attorney.name}
                    </h2>
                    <p className="text-gold text-center">{attorney.title}</p>
                  </div>

                  {/* Right: Details */}
                  <div className="p-8 lg:p-12">
                    {/* Education */}
                    <div className="mb-8">
                      <div className="flex items-center gap-2 mb-4">
                        <GraduationCap className="w-5 h-5 text-gold" />
                        <h3 className="font-display text-navy text-lg">
                          Education
                        </h3>
                      </div>
                      <ul className="space-y-2">
                        {attorney.education.map((edu) => (
                          <li
                            key={edu}
                            className="text-navy/70 text-sm flex items-start gap-2"
                          >
                            <span className="text-gold mt-1">•</span>
                            {edu}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bar Admissions */}
                    <div className="mb-8">
                      <div className="flex items-center gap-2 mb-4">
                        <Scale className="w-5 h-5 text-gold" />
                        <h3 className="font-display text-navy text-lg">
                          Bar Admissions
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {attorney.bar.map((bar) => (
                          <span
                            key={bar}
                            className="px-4 py-2 rounded-full bg-navy text-cream text-sm font-medium"
                          >
                            {bar}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Languages */}
                    <div className="mb-8">
                      <div className="flex items-center gap-2 mb-4">
                        <Globe className="w-5 h-5 text-gold" />
                        <h3 className="font-display text-navy text-lg">
                          Languages
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {attorney.languages.map((lang) => (
                          <span
                            key={lang}
                            className="px-3 py-1 rounded border border-gold/30 text-gold text-sm"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bio */}
                    <div className="mb-8">
                      <p className="text-navy/80 leading-relaxed">
                        {attorney.bio}
                      </p>
                    </div>

                    {/* CTA */}
                    <GoldButton href="/free-consultation" showArrow>
                      Get a Free Consultation
                    </GoldButton>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 bg-navy">
        <div className="container-site text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Heading as="h2" className="text-white text-3xl md:text-4xl mb-6">
              Ready to{" "}
              <span className="text-gold italic">Fight for Your Rights?</span>
            </Heading>
            <p className="text-cream/70 mb-8 max-w-2xl mx-auto">
              Our team is standing by 24/7 to review your case. No win, no fee.
              Se habla español.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GoldButton href="/free-consultation" showArrow>
                Get Your Free Consultation
              </GoldButton>
              <Link
                href="/practice-areas"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-cream/30 text-cream rounded-lg hover:bg-white/5 transition-colors"
              >
                View Practice Areas
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
