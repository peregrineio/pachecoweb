"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import {
  Check,
  ArrowRight,
  Phone,
  Loader2,
  MapPin,
  Scale,
} from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { GoldButton } from "@/components/ui/gold-button";
import { FIRM, PRACTICE_AREAS } from "@/lib/constants";
import { PracticeAreaContent } from "@/lib/practice-area-content";

const inlineFormSchema = z.object({
  name: z.string().min(2, "Name required"),
  phone: z.string().min(10, "Phone required"),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().optional(),
});

type InlineFormData = z.infer<typeof inlineFormSchema>;

interface PracticeAreaPageContentProps {
  content: PracticeAreaContent;
  practiceArea: (typeof PRACTICE_AREAS)[number];
}

export function PracticeAreaPageContent({
  content,
  practiceArea,
}: PracticeAreaPageContentProps) {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const whatIsRef = useRef(null);
  const whatIsInView = useInView(whatIsRef, { once: true, margin: "-100px" });

  const formRef = useRef(null);
  const formInView = useInView(formRef, { once: true, margin: "-100px" });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const phoneNumber = FIRM.phone.replace(/\D/g, "");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InlineFormData>({
    resolver: zodResolver(inlineFormSchema),
  });

  const onSubmit = async (data: InlineFormData) => {
    setIsSubmitting(true);
    try {
      await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          caseType: content.slug,
        }),
      });
      setIsSuccess(true);
      reset();
    } catch {
      // Fail silently, show success anyway for UX
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const relatedAreas = content.relatedAreas
    .map((slug) => PRACTICE_AREAS.find((pa) => pa.slug === slug))
    .filter(Boolean);

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-16 md:pt-40 md:pb-20 bg-navy">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <SectionLabel>{practiceArea.en}</SectionLabel>
            <Heading as="h1" className="text-white text-4xl md:text-5xl mb-6">
              {content.title} Lawyer{" "}
              <span className="text-gold italic">Houston TX</span>
            </Heading>
            <p className="text-cream/70 text-lg leading-relaxed mb-8">
              {content.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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

      {/* What Is Section */}
      <section ref={whatIsRef} className="py-20 md:py-28 bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: What Is */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={whatIsInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <SectionLabel variant="light">Understanding Your Case</SectionLabel>
              <Heading as="h2" className="text-navy text-3xl md:text-4xl mb-6">
                {content.whatIs.heading}
              </Heading>
              <div className="space-y-4 text-navy/70 leading-relaxed">
                {content.whatIs.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Right: How We Help */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={whatIsInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <SectionLabel variant="light">Our Approach</SectionLabel>
              <Heading as="h3" className="text-navy text-2xl md:text-3xl mb-6">
                {content.howWeHelp.heading}
              </Heading>
              <ul className="space-y-4">
                {content.howWeHelp.points.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-navy/70">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Compensation Section */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <SectionLabel variant="light">Your Recovery</SectionLabel>
            <Heading as="h2" className="text-navy text-3xl md:text-4xl">
              {content.compensation.heading}
            </Heading>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto"
          >
            {content.compensation.items.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white rounded-lg px-5 py-4"
              >
                <Scale className="w-5 h-5 text-gold shrink-0" />
                <span className="text-navy text-sm">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Houston Context + Inline Form */}
      <section ref={formRef} className="py-20 md:py-28 bg-navy">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Houston Context */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <div className="flex items-center gap-2 mb-6">
                <MapPin className="w-5 h-5 text-gold" />
                <SectionLabel className="mb-0">Houston Focus</SectionLabel>
              </div>
              <Heading as="h2" className="text-white text-3xl md:text-4xl mb-6">
                {content.houstonContext.heading}
              </Heading>
              <p className="text-cream/70 leading-relaxed mb-8">
                {content.houstonContext.content}
              </p>

              <div className="border-l-4 border-gold pl-6">
                <p className="text-gold text-xl font-display italic mb-4">
                  "No Win, No Fee. That's our promise."
                </p>
                <p className="text-cream/60 text-sm">
                  You pay nothing unless we win your case.
                </p>
              </div>
            </motion.div>

            {/* Right: Inline Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <div className="bg-white rounded-xl p-8 border-t-4 border-gold">
                <h3 className="font-display text-navy text-2xl mb-6">
                  Get Your Free Case Review
                </h3>

                {isSuccess ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-gold" />
                    </div>
                    <p className="text-navy font-semibold">
                      We'll call you within 5 minutes.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name *"
                        {...register("name")}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Phone Number *"
                        {...register("phone")}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Email (optional)"
                        {...register("email")}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                      />
                    </div>
                    <div>
                      <textarea
                        placeholder="Tell us what happened..."
                        rows={3}
                        {...register("message")}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gold hover:bg-gold-light text-navy font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Get My Free Review
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Practice Areas */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <SectionLabel variant="light">Related Practice Areas</SectionLabel>
            <Heading as="h2" className="text-navy text-3xl md:text-4xl">
              We Also Handle{" "}
              <span className="text-gold italic">These Cases</span>
            </Heading>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {relatedAreas.map((area, index) => (
              <motion.div
                key={area?.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={`/practice-areas/${area?.slug}`}
                  className="block bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow group"
                >
                  <h3 className="font-display text-navy text-lg mb-2 group-hover:text-gold transition-colors">
                    {area?.en}
                  </h3>
                  <span className="text-gold text-sm flex items-center justify-center gap-1">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
