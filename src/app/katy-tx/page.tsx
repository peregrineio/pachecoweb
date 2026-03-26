import { Metadata } from "next";
import { KatyPageContent } from "./katy-content";

export const metadata: Metadata = {
  title: "Personal Injury Lawyer Katy TX | Pacheco Couceiro Law Firm",
  description:
    "Katy personal injury attorneys serving I-10 West corridor. Car accidents, truck accidents on I-10. No win, no fee. Se habla español.",
  openGraph: {
    title: "Personal Injury Lawyer Katy TX | Pacheco Couceiro Law Firm",
    description:
      "Katy personal injury attorneys. I-10 accidents. No win, no fee.",
    url: "https://pcinjury.com/katy-tx",
  },
};

export default function KatyPage() {
  return <KatyPageContent />;
}
