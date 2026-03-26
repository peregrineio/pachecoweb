"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Check, ArrowRight, Loader2 } from "lucide-react";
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

export function SugarLandPageContent() {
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
        body: JSON.stringify({ ...data, source: "sugar-land-tx-page" }),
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
              <SectionLabel className="mb-0">Sugar Land, Texas</SectionLabel>
            </div>
            <Heading as="h1" className="text-white text-4xl md:text-5xl mb-6">
              Personal Injury Attorney{" "}
              <span className="text-gold italic">Sugar Land TX</span>
            </Heading>
            <p className="text-cream/70 text-lg leading-relaxed mb-8">
              Serving Sugar Land and Fort Bend County with aggressive personal
              injury representation. Car accidents, slip and falls, and more.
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

      {/* Content Section */}
      <section ref={contentRef} className="py-20 md:py-28 bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={contentInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <SectionLabel variant="light">Fort Bend County</SectionLabel>
              <Heading as="h2" className="text-navy text-3xl md:text-4xl mb-6">
                Fighting for{" "}
                <span className="text-gold italic">Sugar Land Residents</span>
              </Heading>

              <div className="space-y-4 text-navy/70 leading-relaxed mb-8">
                <p>
                  Sugar Land is one of the fastest-growing cities in Texas and
                  one of the most affluent. Located in Fort Bend County
                  southwest of Houston, it's home to families, businesses, and
                  busy roadways.
                </p>
                <p>
                  With growth comes traffic, and with traffic comes accidents.
                  Whether you were injured on Highway 59, at the Sugar Land Town
                  Square, or at a local workplace, our attorneys are ready to
                  fight for you.
                </p>
                <p>
                  Fort Bend County residents deserve the same aggressive
                  representation that we provide throughout the Houston metro.
                  No win, no fee.
                </p>
              </div>

              <h3 className="font-display text-navy text-xl mb-4">
                Fort Bend County Areas We Serve
              </h3>
              <ul className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Sugar Land",
                  "Missouri City",
                  "Richmond",
                  "Rosenberg",
                  "Stafford",
                  "First Colony",
                ].map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span className="text-navy/70 text-sm">{area}</span>
                  </li>
                ))}
              </ul>

              <GoldButton href="/practice-areas" showArrow>
                View Practice Areas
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
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110868.6574455557!2d-95.6349!3d29.6197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640e6f0f0c0f0c0%3A0x8640e6f0f0c0f0c0!2sSugar%20Land%2C%20TX!5e0!3m2!1sen!2sus!4v1711461600000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sugar Land TX Service Area"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="form" className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <SectionLabel variant="light">Free Consultation</SectionLabel>
              <Heading as="h2" className="text-navy text-3xl md:text-4xl mb-4">
                Sugar Land Injury?{" "}
                <span className="text-gold italic">We Can Help</span>
              </Heading>
              <p className="text-navy/70">
                Fill out the form below for a free case review.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-gold"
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
                      <input
                        type="text"
                        {...register("name")}
                        placeholder="Full Name *"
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
                        {...register("phone")}
                        placeholder="Phone Number *"
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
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
                      <input
                        type="email"
                        {...register("email")}
                        placeholder="Email (optional)"
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                      />
                    </div>
                    <div>
                      <select
                        {...register("caseType")}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy bg-white"
                      >
                        <option value="">Case Type *</option>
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
                    <textarea
                      {...register("message")}
                      rows={3}
                      placeholder="Tell us what happened..."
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
                        Get My Free Case Review
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
