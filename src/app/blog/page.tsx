import { Metadata } from "next";
import { BlogIndexContent } from "./blog-content";

export const metadata: Metadata = {
  title: "Blog | Houston Personal Injury Attorneys | Pacheco Couceiro",
  description:
    "Legal insights and guides from Houston personal injury attorneys. Car accidents, truck accidents, Texas law. Free consultation available.",
  openGraph: {
    title: "Blog | Houston Personal Injury Attorneys",
    description: "Legal insights from Houston personal injury attorneys.",
    url: "https://pcinjury.com/blog",
  },
};

export default function BlogPage() {
  return <BlogIndexContent />;
}
