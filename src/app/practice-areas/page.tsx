import { Metadata } from "next";
import { PracticeAreasIndexContent } from "./practice-areas-content";

export const metadata: Metadata = {
  title: "Practice Areas | Houston Personal Injury Lawyers | Pacheco Couceiro",
  description:
    "We handle car accidents, truck accidents, wrongful death, slip & fall, and more. Houston personal injury attorneys. No win, no fee.",
  openGraph: {
    title: "Practice Areas | Houston Personal Injury Lawyers | Pacheco Couceiro",
    description:
      "We handle car accidents, truck accidents, wrongful death, and more. No win, no fee.",
    url: "https://pcinjury.com/practice-areas",
  },
};

export default function PracticeAreasPage() {
  return <PracticeAreasIndexContent />;
}
