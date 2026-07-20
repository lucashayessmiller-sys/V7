import type { Metadata } from "next";
import { getLandingPage } from "@/lib/landing-content";
import { IndustryLandingPage } from "@/components/industry-landing";

const content = getLandingPage("equipment-rental-software")!;

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  alternates: { canonical: `https://www.getbasecrew.com/equipment-rental-software` },
  openGraph: {
    type: "website",
    title: content.metaTitle,
    description: content.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: content.metaTitle,
    description: content.metaDescription,
  },
};

export default function Page() {
  return <IndustryLandingPage content={content} />;
}
