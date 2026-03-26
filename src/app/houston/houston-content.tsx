"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  MapPin,
  Phone,
  Check,
  ArrowRight,
  Loader2,
  Scale,
  Clock,
  Users,
} from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { GoldButton } from "@/components/ui/gold-button";
import { FIRM, CASE_TYPES } from "@/lib/constants";

const formSchema = z.object({
  name: z.string().min(2, "Name required"),
  phone: z.string().min(10, "Phone required"),
  email: z.string().email().optional().or(z.literal("")),
  caseType: z.string().min(1, "Please select a case type"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const houstonStats = [
  { icon: Scale, value: "10+", label: "Years of Experience" },
  { icon: Users, value: "4", label: "Languages Spoken" },
  { icon: Clock, value: "24/7", label: "Available for Clients" },
  { icon: MapPin, value: "4", label: "Texas Offices" },
];

export function HoustonPageContent() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const contentRef = useRef(null);
  const contentInView = useInView(contentRef, { once: true, margin: "-100px" });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const phoneNumber = FIRM.phone.replace(/\D/g, "");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setIsSuccess(true);
      reset();
    } catch {
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="w-5 h-5 text-gold" />
              <SectionLabel className="mb-0">Houston, Texas</SectionLabel>
            </div>
            <Heading as="h1" className="text-white text-4xl md:text-5xl mb-6">
              Personal Injury Lawyer{" "}
              <span className="text-gold italic">Houston TX</span>
            </Heading>
            <p className="text-cream/70 text-lg leading-relaxed mb-8">
              Serving Houston and all of Harris County with aggressive personal
              injury representation. From I-10 truck accidents to downtown slip
              and falls, we fight for Houston injury victims.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <GoldButton href="#form" showArrow>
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

      {/* Stats Bar */}
      <section className="py-8 bg-gold">
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {houstonStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 justify-center md:justify-start"
                >
                  <Icon className="w-6 h-6 text-navy" />
                  <div>
                    <span className="block font-display text-2xl text-navy font-bold">
                      {stat.value}
                    </span>
                    <span className="text-navy/70 text-sm">{stat.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Content + Map Section */}
      <section ref={contentRef} className="py-20 md:py-28 bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={contentInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <SectionLabel variant="light">Harris County</SectionLabel>
              <Heading as="h2" className="text-navy text-3xl md:text-4xl mb-6">
                Serving Houston and{" "}
                <span className="text-gold italic">All of Harris County</span>
              </Heading>

              <div className="space-y-4 text-navy/70 leading-relaxed mb-8">
                <p>
                  Houston is the largest city in Texas and the fourth largest in
                  the United States. With over 2 million residents and millions
                  more in the greater metropolitan area, accidents are
                  unfortunately common.
                </p>
                <p>
                  Our Houston office is led by Attorney Alex Gonzalez, a
                  litigation-focused personal injury attorney born in South
                  Texas. He brings courtroom energy and aggressive
                  representation to every Houston case.
                </p>
                <p>
                  We serve clients throughout Harris County, including Downtown
                  Houston, the Heights, Montrose, Midtown, the Galleria area,
                  Memorial, and beyond.
                </p>
              </div>

              <h3 className="font-display text-navy text-xl mb-4">
                Cases We Handle in Houston
              </h3>
              <ul className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Car Accidents",
                  "Truck Accidents",
                  "Motorcycle Accidents",
                  "Wrongful Death",
                  "Slip & Fall",
                  "Workplace Injuries",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-gold" />
                    <span className="text-navy/70 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <GoldButton href="/practice-areas" showArrow>
                View All Practice Areas
              </GoldButton>
            </motion.div>

            {/* Right: Map */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={contentInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <div className="rounded-xl overflow-hidden h-[400px] lg:h-full min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d443086.5772623859!2d-95.68191854999999!3d29.8170038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640b8b4488d8501%3A0xca0d02def365053b!2sHouston%2C%20TX!5e0!3m2!1sen!2sus!4v1711461600000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Houston Office Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Form Section */}
      <section id="form" className="py-20 md:py-28 bg-navy">
        <div className="container-site">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <SectionLabel>Free Consultation</SectionLabel>
              <Heading as="h2" className="text-white text-3xl md:text-4xl mb-4">
                Get Your Free{" "}
                <span className="text-gold italic">Case Review</span>
              </Heading>
              <p className="text-cream/70">
                Fill out the form below and we'll call you within 5 minutes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 border-t-4 border-gold"
            >
              {isSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-display text-navy text-2xl mb-2">
                    We Received Your Request
                  </h3>
                  <p className="text-navy/70">
                    Expect a call within 5 minutes.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-navy mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        {...register("name")}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                        placeholder="Your full name"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        {...register("phone")}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                        placeholder="(123) 456-7890"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-navy mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        {...register("email")}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                        placeholder="you@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-2">
                        Case Type *
                      </label>
                      <select
                        {...register("caseType")}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy bg-white"
                      >
                        <option value="">Select case type</option>
                        {CASE_TYPES.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                      {errors.caseType && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.caseType.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Tell Us What Happened
                    </label>
                    <textarea
                      {...register("message")}
                      rows={4}
                      className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy resize-none"
                      placeholder="Briefly describe your situation..."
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
                        Get My Free Case Review
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-navy/40">
                    By submitting, you agree to be contacted by our firm.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
