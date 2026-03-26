"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { FIRM, PRACTICE_AREAS } from "@/lib/constants";
import { GoldButton } from "@/components/ui/gold-button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/practice-areas", label: "Practice Areas", hasMega: true },
  { href: "/attorneys", label: "Attorneys" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const pathname = usePathname();
  const isSpanish = pathname.startsWith("/es");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const phoneNumber = FIRM.phone.replace(/\D/g, "");

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-navy/95 backdrop-blur-md shadow-lg"
            : "bg-navy"
        )}
      >
        <nav className="container-site">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              {/* PC Monogram */}
              <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center">
                <span className="font-display font-bold text-navy text-lg">
                  PC
                </span>
              </div>
              <div className="hidden sm:block">
                <span className="font-display text-xl">
                  <span className="text-gold">Pacheco</span>{" "}
                  <span className="text-white">Couceiro</span>
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.hasMega && setIsMegaOpen(true)}
                  onMouseLeave={() => link.hasMega && setIsMegaOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium transition-colors hover:text-gold",
                      pathname === link.href ? "text-gold" : "text-cream"
                    )}
                  >
                    {link.label}
                    {link.hasMega && <ChevronDown className="w-4 h-4" />}
                  </Link>

                  {/* Mega Dropdown */}
                  {link.hasMega && (
                    <AnimatePresence>
                      {isMegaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                        >
                          <div className="w-[600px] bg-navy-dark rounded-xl shadow-2xl border border-gold/20 p-6">
                            <div className="grid grid-cols-3 gap-4">
                              {PRACTICE_AREAS.map((area) => (
                                <Link
                                  key={area.slug}
                                  href={`/practice-areas/${area.slug}`}
                                  className="text-sm text-cream hover:text-gold transition-colors py-2"
                                >
                                  {isSpanish ? area.es : area.en}
                                </Link>
                              ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-gold/20">
                              <Link
                                href="/practice-areas"
                                className="text-sm text-gold hover:text-gold-light flex items-center gap-1"
                              >
                                View All Practice Areas →
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Phone */}
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="font-semibold">{FIRM.phone}</span>
              </a>

              {/* CTA */}
              <GoldButton href="/free-consultation" size="sm">
                Free Consultation
              </GoldButton>

              {/* Language Toggle */}
              <Link
                href={isSpanish ? "/" : "/es"}
                className="text-sm font-medium text-cream hover:text-gold transition-colors border border-cream/30 px-3 py-1.5 rounded-md hover:border-gold"
              >
                {isSpanish ? "EN" : "ES"}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 text-white hover:text-gold transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Menu */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-[80%] max-w-sm bg-navy shadow-2xl"
            >
              <div className="flex flex-col h-full pt-24 pb-8 px-6">
                {/* Phone & WhatsApp at top */}
                <div className="flex flex-col gap-3 mb-8 pb-6 border-b border-gold/20">
                  <a
                    href={`tel:${phoneNumber}`}
                    className="flex items-center gap-3 text-gold font-semibold text-lg"
                  >
                    <Phone className="w-5 h-5" />
                    {FIRM.phone}
                  </a>
                  <a
                    href={`https://wa.me/${FIRM.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[#25D366] font-semibold"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-4 flex-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "text-lg font-medium transition-colors",
                        pathname === link.href ? "text-gold" : "text-cream hover:text-gold"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                {/* Bottom */}
                <div className="mt-auto pt-6 border-t border-gold/20">
                  <GoldButton href="/free-consultation" className="w-full mb-4">
                    Free Consultation
                  </GoldButton>

                  <Link
                    href={isSpanish ? "/" : "/es"}
                    className="block text-center text-cream hover:text-gold transition-colors"
                  >
                    {isSpanish ? "Switch to English" : "Cambiar a Español"}
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
