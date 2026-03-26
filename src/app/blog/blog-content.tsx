"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Clock, User, Calendar } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { GoldButton } from "@/components/ui/gold-button";
import { blogPosts } from "@/lib/blog-content";

export function BlogIndexContent() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const postsRef = useRef(null);
  const postsInView = useInView(postsRef, { once: true, margin: "-100px" });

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
            <SectionLabel>Our Blog</SectionLabel>
            <Heading as="h1" className="text-white text-4xl md:text-5xl mb-6">
              Legal Insights for{" "}
              <span className="text-gold italic">Injury Victims</span>
            </Heading>
            <p className="text-cream/70 text-lg leading-relaxed">
              Helpful guides, Texas law updates, and insights from our
              experienced personal injury attorneys.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section ref={postsRef} className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={postsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all h-full"
                >
                  {/* Category Badge */}
                  <div className="p-6 pb-0">
                    <span className="inline-block px-3 py-1 text-xs font-semibold text-gold bg-gold/10 rounded-full">
                      {post.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h2 className="font-display text-xl text-navy mb-3 group-hover:text-gold transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-navy/60 text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-navy/50 mb-4">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Read More */}
                    <span className="inline-flex items-center gap-1 text-gold text-sm font-medium group-hover:gap-2 transition-all">
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy">
        <div className="container-site text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Heading as="h2" className="text-white text-3xl md:text-4xl mb-6">
              Have Questions About{" "}
              <span className="text-gold italic">Your Case?</span>
            </Heading>
            <p className="text-cream/70 mb-8 max-w-2xl mx-auto">
              Our attorneys are available 24/7 for a free consultation. Get
              personalized advice for your specific situation.
            </p>
            <GoldButton href="/free-consultation" showArrow>
              Get Your Free Consultation
            </GoldButton>
          </motion.div>
        </div>
      </section>
    </>
  );
}
