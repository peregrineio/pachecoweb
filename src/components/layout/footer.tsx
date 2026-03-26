"use client";

import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { FIRM, PRACTICE_AREAS, OFFICES } from "@/lib/constants";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Attorneys", href: "/attorneys" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Free Consultation", href: "/free-consultation" },
  { label: "Blog", href: "/blog" },
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export function Footer() {
  const houstonOffice = OFFICES.find((o) => o.isPrimary);
  const phoneNumber = FIRM.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${FIRM.whatsapp}`;

  return (
    <footer className="relative bg-navy-dark pt-20 pb-8 overflow-hidden">
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="font-display text-[8vw] md:text-[6vw] font-bold text-white/[0.06] whitespace-nowrap tracking-wider">
          PACHECO COUCEIRO
        </span>
      </div>

      <div className="container-site relative z-10">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
          {/* Column 1: Logo + Social */}
          <div>
            {/* Logo */}
            <Link href="/" className="inline-block mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-gold flex items-center justify-center">
                  <span className="font-display text-navy font-bold text-lg">
                    PC
                  </span>
                </div>
                <div>
                  <span className="font-display text-white text-lg block leading-tight">
                    Pacheco Couceiro
                  </span>
                  <span className="text-cream/50 text-xs">Law Firm</span>
                </div>
              </div>
            </Link>

            <p className="text-cream/60 text-sm leading-relaxed mb-6">
              Fighting for injury victims across Texas. No win, no fee.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold/20 flex items-center justify-center text-cream/70 hover:text-gold transition-colors"
                  aria-label={social.label}
                >
                  <span className="text-xs font-semibold">
                    {social.label.charAt(0)}
                  </span>
                </a>
              ))}
            </div>

            {/* Language Toggle */}
            <div className="flex gap-2 mt-6">
              <Link
                href="/"
                className="px-3 py-1 text-sm text-gold border border-gold/30 rounded hover:bg-gold/10 transition-colors"
              >
                EN
              </Link>
              <Link
                href="/es"
                className="px-3 py-1 text-sm text-cream/60 border border-cream/20 rounded hover:border-cream/40 transition-colors"
              >
                ES
              </Link>
            </div>
          </div>

          {/* Column 2: Practice Areas */}
          <div>
            <h4 className="font-display text-white text-lg mb-6">
              Practice Areas
            </h4>
            <ul className="space-y-3">
              {PRACTICE_AREAS.slice(0, 8).map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="text-cream/60 hover:text-gold transition-colors text-sm"
                  >
                    {area.en}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/practice-areas"
                  className="text-gold hover:text-gold-light transition-colors text-sm font-semibold"
                >
                  View All →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Houston Office */}
          <div>
            <h4 className="font-display text-white text-lg mb-6">
              Houston Office
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-cream/60 text-sm">
                  {houstonOffice?.address || "Houston, TX"}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center gap-3 text-cream/60 hover:text-gold transition-colors"
                >
                  <Phone className="w-5 h-5 text-gold" />
                  <span className="text-sm">{FIRM.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-cream/60 hover:text-gold transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-gold" />
                  <span className="text-sm">WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${FIRM.email}`}
                  className="flex items-center gap-3 text-cream/60 hover:text-gold transition-colors"
                >
                  <Mail className="w-5 h-5 text-gold" />
                  <span className="text-sm">{FIRM.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h4 className="font-display text-white text-lg mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-cream/60 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Bottom Row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream/40 text-xs">
              © {new Date().getFullYear()} Pacheco Couceiro Law Firm. All rights
              reserved.
            </p>
            <div className="flex gap-4 text-cream/40 text-xs">
              <Link href="/privacy" className="hover:text-cream/60">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-cream/60">
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Texas Bar Disclaimer */}
          <p className="text-cream/30 text-[10px] text-center mt-6 leading-relaxed max-w-3xl mx-auto">
            Attorney Advertising. Prior results do not guarantee a similar
            outcome. This website does not constitute legal advice or create an
            attorney-client relationship. Please do not send confidential
            information until an attorney-client relationship has been
            established.
          </p>
        </div>
      </div>
    </footer>
  );
}
