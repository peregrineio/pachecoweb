import { Metadata } from "next";
import { SugarLandPageContent } from "./sugar-land-content";

export const metadata: Metadata = {
  title: "Personal Injury Attorney Sugar Land TX | Pacheco Couceiro Law Firm",
  description:
    "Sugar Land personal injury attorneys serving Fort Bend County. Car accidents, truck accidents, slip & fall. No win, no fee. Se habla español.",
  openGraph: {
    title: "Personal Injury Attorney Sugar Land TX | Pacheco Couceiro Law Firm",
    description:
      "Sugar Land personal injury attorneys. Fort Bend County. No win, no fee.",
    url: "https://pcinjury.com/sugar-land-tx",
  },
};

export default function SugarLandPage() {
  return <SugarLandPageContent />;
}
