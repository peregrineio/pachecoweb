"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Users, Scale, Heart, Shield, Target } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { GoldButton } from "@/components/ui/gold-button";

const timeline = [
  {
    year: "2016",
    city: "Brownsville",
    description: "Founded by Attorney Marco Pacheco with a mission to fight for injury victims.",
  },
  {
    year: "2019",
    city: "San Antonio",
    description: "Expanded to serve the greater San Antonio area.",
  },
  {
    year: "2025",
    city: "Houston",
    description: "Opening our Houston office to serve the largest city in Texas.",
  },
  {
    year: "2025",
    city: "Monterrey",
    description: "International expansion to serve clients across the border.",
  },
];

const values = [
  {
    icon: Shield,
    title: "Aggressive Representation",
    description: "We don't back down. We fight hard in negotiations and in the courtroom.",
  },
  {
    icon: Heart,
    title: "Client-First Approach",
    description: "Your case is personal to us. We treat every client like family.",
  },
  {
    icon: Users,
    title: "Bilingual Service",
    description: "English, Spanish, French, Italian. We speak your language.",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description: "Our focus is maximum compensation for your injuries and losses.",
  },
];

const credentials = [
  "Texas State Bar Association",
  "New York State Bar Association",
  "Spain Bar Association",
  "American Association for Justice",
  "Texas Trial Lawyers Association",
  "Houston Bar Association",
];

export function AboutPageContent() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const storyRef = useRef(null);
  const storyInView = useInView(storyRef, { once: true, margin: "-100px" });

  const timelineRef = useRef(null);
  const timelineInView = useInView(timelineRef, { once: true, margin: "-100px" });

  const valuesRef = useRef(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-100px" });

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
            <SectionLabel>About Our Firm</SectionLabel>
            <Heading as="h1" className="text-white text-4xl md:text-5xl mb-6">
              Built on a Mission to{" "}
              <span className="text-gold italic">Fight for Victims</span>
            </Heading>
            <p className="text-cream/70 text-lg leading-relaxed">
              Since 2016, Pacheco Couceiro Law Firm has been fighting for injury
              victims across Texas. Now, we're proud to serve Houston.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section ref={storyRef} className="py-20 md:py-28 bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Story */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <SectionLabel variant="light">Our Story</SectionLabel>
              <Heading as="h2" className="text-navy text-3xl md:text-4xl mb-6">
                From Brownsville to{" "}
                <span className="text-gold italic">Houston</span>
              </Heading>

              <div className="space-y-6 text-navy/70 leading-relaxed">
                <p>
                  In 2016, Attorney Marco Pacheco founded our firm in
                  Brownsville, Texas with a singular mission: provide
                  aggressive, client-first legal representation to injury
                  victims who felt overlooked by the system.
                </p>
                <p>
                  What started as a small practice quickly grew into one of the
                  most respected personal injury firms in South Texas. Our
                  bilingual team — fluent in English, Spanish, French, and
                  Italian — ensures that every client feels heard and
                  understood.
                </p>
                <p>
                  In 2025, we're proud to announce the opening of our Houston
                  office, led by Attorney Alex Gonzalez. We're bringing the same
                  aggressive representation that made us successful in the Rio
                  Grande Valley to the largest city in Texas.
                </p>
                <p className="font-semibold text-navy">
                  Our promise remains the same:{" "}
                  <span className="text-gold">No Win, No Fee.</span>
                </p>
              </div>
            </motion.div>

            {/* Right: Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="bg-cream rounded-xl p-8 text-center">
                <span className="block text-gold text-5xl font-bold font-display mb-2">
                  10+
                </span>
                <span className="text-navy/70">Years of Experience</span>
              </div>
              <div className="bg-cream rounded-xl p-8 text-center">
                <span className="block text-gold text-5xl font-bold font-display mb-2">
                  4
                </span>
                <span className="text-navy/70">Offices Across Texas</span>
              </div>
              <div className="bg-cream rounded-xl p-8 text-center">
                <span className="block text-gold text-5xl font-bold font-display mb-2">
                  4
                </span>
                <span className="text-navy/70">Languages Spoken</span>
              </div>
              <div className="bg-cream rounded-xl p-8 text-center">
                <span className="block text-gold text-5xl font-bold font-display mb-2">
                  24/7
                </span>
                <span className="text-navy/70">Available for Clients</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section ref={timelineRef} className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <SectionLabel variant="light">Our Journey</SectionLabel>
            <Heading as="h2" className="text-navy text-3xl md:text-4xl">
              Growing to{" "}
              <span className="text-gold italic">Serve More Clients</span>
            </Heading>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gold/30 -translate-x-1/2 hidden md:block" />

            <div className="space-y-8 md:space-y-0">
              {timeline.map((item, index) => (
                <motion.div
                  key={`${item.year}-${item.city}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={`relative md:grid md:grid-cols-2 md:gap-8 ${
                    index % 2 === 0 ? "" : "md:direction-rtl"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`bg-white rounded-xl p-6 shadow-sm ${
                      index % 2 === 0
                        ? "md:text-right md:pr-12"
                        : "md:col-start-2 md:pl-12"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3 md:justify-end">
                      <MapPin className="w-5 h-5 text-gold" />
                      <span className="font-display text-gold text-lg">
                        {item.city}
                      </span>
                    </div>
                    <span className="block text-3xl font-bold font-display text-navy mb-2">
                      {item.year}
                    </span>
                    <p className="text-navy/70">{item.description}</p>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-1/2 top-8 w-4 h-4 rounded-full bg-gold border-4 border-cream -translate-x-1/2 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-20 md:py-28 bg-navy">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <SectionLabel>Our Values</SectionLabel>
            <Heading as="h2" className="text-white text-3xl md:text-4xl">
              What We{" "}
              <span className="text-gold italic">Stand For</span>
            </Heading>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                  className="bg-white/[0.04] border border-gold/20 rounded-xl p-6 text-center hover:border-gold/40 hover:bg-white/[0.06] transition-all"
                >
                  <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-display text-white text-lg mb-3">
                    {value.title}
                  </h3>
                  <p className="text-cream/60 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <SectionLabel variant="light">Credentials</SectionLabel>
            <Heading as="h2" className="text-navy text-3xl md:text-4xl">
              Professional{" "}
              <span className="text-gold italic">Memberships</span>
            </Heading>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {credentials.map((credential) => (
              <div
                key={credential}
                className="flex items-center gap-2 px-6 py-3 bg-cream rounded-full"
              >
                <Scale className="w-4 h-4 text-gold" />
                <span className="text-navy text-sm font-medium">
                  {credential}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gold">
        <div className="container-site text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Heading as="h2" className="text-navy text-3xl md:text-4xl mb-6">
              Ready for Your Free Consultation?
            </Heading>
            <p className="text-navy/70 mb-8 max-w-2xl mx-auto">
              Our team is available 24/7 to review your case. No win, no fee.
              Call us now or fill out our form.
            </p>
            <GoldButton
              href="/free-consultation"
              showArrow
              className="bg-navy text-cream hover:bg-navy-dark"
            >
              Get Your Free Case Review
            </GoldButton>
          </motion.div>
        </div>
      </section>
    </>
  );
}
