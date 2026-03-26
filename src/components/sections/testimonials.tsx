"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Star } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";

const testimonials = [
  {
    id: 1,
    quote:
      "Alex Gonzalez fought hard for our family after my husband's 18-wheeler accident. They handled everything.",
    name: "Maria R.",
    caseType: "Truck Accident",
    initials: "MR",
  },
  {
    id: 2,
    quote:
      "Called at 10pm after my accident and someone answered. Professional, bilingual, and they WON.",
    name: "Carlos M.",
    caseType: "Car Accident",
    initials: "CM",
  },
  {
    id: 3,
    quote:
      "Treated us like family. Never let us feel alone. And they delivered.",
    name: "Jennifer T.",
    caseType: "Wrongful Death",
    initials: "JT",
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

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
          <SectionLabel variant="light">Testimonials</SectionLabel>
          <Heading as="h2" className="text-navy text-3xl md:text-4xl">
            Hear Directly from Our{" "}
            <span className="text-gold italic">Clients and Families</span>
          </Heading>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Cards Container */}
          <div className="flex gap-6 transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / 3)}%)`,
            }}
          >
            {/* Duplicate testimonials for infinite feel */}
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className="flex-shrink-0 w-full md:w-[calc(33.333%-16px)]"
              >
                <div className="bg-white rounded-xl p-8 shadow-sm h-full">
                  {/* 5-Star Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-gold text-gold"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="font-display text-lg md:text-xl text-navy italic leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    {/* Gold Avatar Circle */}
                    <div className="w-12 h-12 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center">
                      <span className="font-semibold text-gold text-sm">
                        {testimonial.initials}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-navy">
                        {testimonial.name}
                      </p>
                      <span className="inline-block px-3 py-1 mt-1 text-xs font-medium text-gold bg-gold/10 rounded-full">
                        {testimonial.caseType}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentIndex === index
                    ? "bg-gold w-8"
                    : "bg-gold/30 hover:bg-gold/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Google Reviews Badge Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-10"
        >
          <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-navy/10">
            {/* Google G Logo Placeholder */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 via-red-500 to-yellow-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-gold text-gold"
                  />
                ))}
              </div>
              <span className="text-navy font-semibold">5.0</span>
              <span className="text-navy/60 text-sm">Google Reviews</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
