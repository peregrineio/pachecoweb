"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, User, Calendar, Phone } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { GoldButton } from "@/components/ui/gold-button";
import { FIRM } from "@/lib/constants";
import { BlogPost, blogPosts } from "@/lib/blog-content";

interface BlogPostContentProps {
  post: BlogPost;
}

export function BlogPostContent({ post }: BlogPostContentProps) {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const contentRef = useRef(null);
  const contentInView = useInView(contentRef, { once: true, margin: "-100px" });

  const phoneNumber = FIRM.phone.replace(/\D/g, "");

  // Get related posts (other posts, excluding current)
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  // Format date
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-16 md:pt-40 md:pb-20 bg-navy">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            {/* Back Link */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-cream/60 hover:text-cream mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            {/* Category */}
            <span className="inline-block px-3 py-1 text-xs font-semibold text-gold bg-gold/20 rounded-full mb-6">
              {post.category}
            </span>

            {/* Title */}
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-6">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-cream/60 text-sm">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section ref={contentRef} className="py-16 md:py-24 bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-[1fr_300px] gap-12 lg:gap-16">
            {/* Main Content */}
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-navy prose-p:text-navy/70 prose-p:leading-relaxed prose-strong:text-navy prose-li:text-navy/70 prose-ul:text-navy/70"
            >
              {/* Render markdown-like content */}
              {post.content.split("\n\n").map((block, index) => {
                // Handle headers
                if (block.startsWith("## ")) {
                  return (
                    <h2 key={index} className="text-2xl mt-8 mb-4">
                      {block.replace("## ", "")}
                    </h2>
                  );
                }
                if (block.startsWith("### ")) {
                  return (
                    <h3 key={index} className="text-xl mt-6 mb-3">
                      {block.replace("### ", "")}
                    </h3>
                  );
                }
                // Handle lists
                if (block.startsWith("- ")) {
                  const items = block.split("\n").filter((line) => line.startsWith("- "));
                  return (
                    <ul key={index} className="my-4 space-y-2">
                      {items.map((item, i) => (
                        <li key={i}>{item.replace("- ", "")}</li>
                      ))}
                    </ul>
                  );
                }
                // Handle bold text in paragraphs
                const formattedBlock = block.replace(
                  /\*\*(.*?)\*\*/g,
                  '<strong>$1</strong>'
                );
                return (
                  <p
                    key={index}
                    dangerouslySetInnerHTML={{ __html: formattedBlock }}
                  />
                );
              })}
            </motion.article>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 30 }}
              animate={contentInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              {/* CTA Card */}
              <div className="bg-navy rounded-xl p-6">
                <h3 className="font-display text-white text-xl mb-4">
                  Need Legal Help?
                </h3>
                <p className="text-cream/70 text-sm mb-6">
                  Get a free consultation with our experienced attorneys. No win,
                  no fee.
                </p>
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center justify-center gap-2 w-full bg-gold hover:bg-gold-light text-navy font-semibold py-3 rounded-lg transition-colors mb-3"
                >
                  <Phone className="w-4 h-4" />
                  {FIRM.phone}
                </a>
                <GoldButton
                  href="/free-consultation"
                  className="w-full justify-center bg-transparent border border-gold text-gold hover:bg-gold hover:text-navy"
                >
                  Free Consultation
                </GoldButton>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="bg-cream rounded-xl p-6">
                  <h3 className="font-display text-navy text-lg mb-4">
                    Related Articles
                  </h3>
                  <div className="space-y-4">
                    {relatedPosts.map((relatedPost) => (
                      <Link
                        key={relatedPost.slug}
                        href={`/blog/${relatedPost.slug}`}
                        className="block group"
                      >
                        <span className="text-xs text-gold">{relatedPost.category}</span>
                        <h4 className="font-medium text-navy text-sm leading-snug group-hover:text-gold transition-colors">
                          {relatedPost.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gold">
        <div className="container-site text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-navy text-2xl md:text-3xl mb-4">
              Injured? We Can Help.
            </h2>
            <p className="text-navy/70 mb-6 max-w-xl mx-auto">
              Don't navigate your personal injury case alone. Our attorneys are
              available 24/7 for a free consultation.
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
