import { PageWrapper } from "@/components/layout/PageWrapper";
import { Hero } from "@/components/sections/Hero";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { AboutBlock } from "@/components/sections/AboutBlock";
import { site } from "@/content/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
};

export default function HomePage() {
  return (
    <PageWrapper>
      <Hero />
      <FeaturedWork />
      <ProofStrip />
      <AboutBlock />
    </PageWrapper>
  );
}
