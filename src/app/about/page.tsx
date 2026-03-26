import { Metadata } from "next";
import { AboutPageContent } from "./about-content";

export const metadata: Metadata = {
  title: "About Pacheco Couceiro Law Firm | Houston Personal Injury Attorneys",
  description:
    "Founded in 2016 in Brownsville, TX. Now serving Houston with aggressive, bilingual personal injury representation. No win, no fee.",
  openGraph: {
    title: "About Pacheco Couceiro Law Firm | Houston Personal Injury Attorneys",
    description:
      "Founded in 2016 in Brownsville, TX. Now serving Houston. No win, no fee. Se habla español.",
    url: "https://pcinjury.com/about",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
