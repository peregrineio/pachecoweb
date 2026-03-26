import { Metadata } from "next";
import { ContactPageContent } from "./contact-content";

export const metadata: Metadata = {
  title: "Contact Us | Houston Personal Injury Lawyers | Pacheco Couceiro",
  description:
    "Contact Pacheco Couceiro Law Firm. 4 offices in Texas. Available 24/7. Se habla español. Call or fill out our form for a free consultation.",
  openGraph: {
    title: "Contact Us | Houston Personal Injury Lawyers",
    description:
      "Contact us 24/7. 4 Texas offices. Se habla español.",
    url: "https://pcinjury.com/contact",
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
