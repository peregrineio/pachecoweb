import { Metadata } from "next";
import { AttorneysPageContent } from "./attorneys-content";

export const metadata: Metadata = {
  title: "Personal Injury Attorneys Houston TX | Meet Our Team | Pacheco Couceiro",
  description:
    "Meet the aggressive personal injury attorneys at Pacheco Couceiro Law Firm. Licensed in Texas and New York. Bilingual team. No win, no fee.",
  openGraph: {
    title: "Personal Injury Attorneys Houston TX | Meet Our Team | Pacheco Couceiro",
    description:
      "Meet our team of aggressive personal injury attorneys. Licensed in Texas and New York. Se habla español.",
    url: "https://pcinjury.com/attorneys",
  },
};

export default function AttorneysPage() {
  return <AttorneysPageContent />;
}
