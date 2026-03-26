import { Metadata } from "next";
import { FreeConsultationContent } from "./free-consultation-content";

export const metadata: Metadata = {
  title: "Free Consultation | Houston Personal Injury Lawyers | Pacheco Couceiro",
  description:
    "Get a free case review from Houston's aggressive personal injury attorneys. No win, no fee. Se habla español. Call 24/7 or fill out our form.",
  openGraph: {
    title: "Free Consultation | Houston Personal Injury Lawyers",
    description:
      "Free case review. No win, no fee. Se habla español.",
    url: "https://pcinjury.com/free-consultation",
  },
};

export default function FreeConsultationPage() {
  return <FreeConsultationContent />;
}
