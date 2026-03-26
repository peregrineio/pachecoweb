"use client";

import { motion } from "framer-motion";

const trustItems = [
  "10+ Years",
  "4 Texas Offices",
  "Free Case Review",
  "No Win No Fee",
  "Se Habla Español",
  "Licensed TX & NY",
  "24/7 Available",
];

export function TrustBar() {
  // Triple the items for seamless infinite scroll
  const duplicatedItems = [...trustItems, ...trustItems, ...trustItems];

  return (
    <section className="py-4 bg-cream overflow-hidden">
      {/* Desktop: Static */}
      <div className="hidden md:flex items-center justify-center gap-6 container-site">
        {trustItems.map((item, index) => (
          <div key={item} className="flex items-center gap-6">
            <span className="text-navy text-xs font-semibold uppercase tracking-[0.15em]">
              {item}
            </span>
            {index < trustItems.length - 1 && (
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            )}
          </div>
        ))}
      </div>

      {/* Mobile: Infinite Marquee */}
      <div className="md:hidden relative">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{
            x: {
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {duplicatedItems.map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-8">
              <span className="text-navy text-xs font-semibold uppercase tracking-[0.15em]">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
