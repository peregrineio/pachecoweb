"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Check,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { FIRM, OFFICES } from "@/lib/constants";

const formSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Subject required"),
  message: z.string().min(10, "Message required"),
});

type FormData = z.infer<typeof formSchema>;

export function ContactPageContent() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const officesRef = useRef(null);
  const officesInView = useInView(officesRef, { once: true, margin: "-100px" });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const phoneNumber = FIRM.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${FIRM.whatsapp}`;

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
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone || "",
          caseType: "contact-form",
          message: `Subject: ${data.subject}\n\n${data.message}`,
          source: "contact-page",
        }),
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
            className="text-center max-w-3xl mx-auto"
          >
            <SectionLabel>Contact Us</SectionLabel>
            <Heading as="h1" className="text-white text-4xl md:text-5xl mb-6">
              Get in{" "}
              <span className="text-gold italic">Touch With Us</span>
            </Heading>
            <p className="text-cream/70 text-lg leading-relaxed mb-8">
              Have questions? Need to schedule a consultation? We're available
              24/7 to help you.
            </p>

            {/* Quick Contact */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span className="font-semibold">{FIRM.phone}</span>
              </a>
              <a
                href={`mailto:${FIRM.email}`}
                className="flex items-center gap-2 text-cream/70 hover:text-cream transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>{FIRM.email}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cream/70 hover:text-cream transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Offices Grid */}
      <section ref={officesRef} className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={officesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <SectionLabel variant="light">Our Locations</SectionLabel>
            <Heading as="h2" className="text-navy text-3xl md:text-4xl">
              4 Offices Across{" "}
              <span className="text-gold italic">Texas & Mexico</span>
            </Heading>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {OFFICES.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 30 }}
                animate={officesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white rounded-xl p-6 ${
                  office.isPrimary
                    ? "ring-2 ring-gold shadow-lg"
                    : "shadow-sm"
                }`}
              >
                {office.isPrimary && (
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-navy bg-gold/20 rounded-full mb-4">
                    PRIMARY
                  </span>
                )}
                <h3 className="font-display text-navy text-xl mb-4">
                  {office.city}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2 text-navy/70 text-sm">
                    <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                    <span>{office.address}</span>
                  </div>
                  <a
                    href={`tel:${office.phone.replace(/\D/g, "")}`}
                    className="flex items-center gap-2 text-gold hover:text-gold-dark transition-colors font-semibold"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{office.phone}</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={officesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-sm">
              <Clock className="w-5 h-5 text-gold" />
              <span className="text-navy font-medium">{FIRM.hours}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map + Form Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Map */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <h2 className="font-display text-navy text-2xl mb-6">
                Houston Office
              </h2>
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

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <h2 className="font-display text-navy text-2xl mb-6">
                Send Us a Message
              </h2>

              <div className="bg-cream rounded-xl p-8">
                {isSuccess ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-gold" />
                    </div>
                    <h3 className="font-display text-navy text-2xl mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-navy/70">
                      We'll get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-navy mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          {...register("name")}
                          className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy bg-white"
                        />
                        {errors.name && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.name.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          {...register("email")}
                          className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy bg-white"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-navy mb-2">
                          Phone (optional)
                        </label>
                        <input
                          type="tel"
                          {...register("phone")}
                          className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy mb-2">
                          Subject *
                        </label>
                        <select
                          {...register("subject")}
                          className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy bg-white"
                        >
                          <option value="">Select a subject</option>
                          <option value="case-inquiry">Case Inquiry</option>
                          <option value="general-question">
                            General Question
                          </option>
                          <option value="media-inquiry">Media Inquiry</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.subject && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.subject.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy mb-2">
                        Message *
                      </label>
                      <textarea
                        {...register("message")}
                        rows={5}
                        className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy bg-white resize-none"
                      />
                      {errors.message && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gold hover:bg-gold-light text-navy font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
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
    </>
  );
}
