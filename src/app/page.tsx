import { Hero } from "@/components/hero/Hero";
import { Problem } from "@/components/Problem";
import { Solutions } from "@/components/home/Solutions";
import { Orgavia } from "@/components/home/Orgavia";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { Audience, FinalCta, Future, WhyUs, Work } from "@/components/home/Sections";
import { RevealObserver } from "@/components/Reveal";

/**
 * Homepage, following the 12-section plan in Samuel's document:
 * 1 hero · 2 trust bar (held: no approved logos) · 3 problem · 4 solutions · 5 OrgaviaHR · 6 work (Tempo, pending)
 * 7 who we work with · 8 process · 9 why us · 10 testimonials (held: none approved) · 11 insights (held: no articles)
 * + where we are heading (brief section 10) · 12 final call to action.
 */
export default function HomePage() {
  return (
    <>
      <Hero runwayId="problem" />
      <Problem />
      <Solutions />
      <Orgavia />
      <Work />
      <Audience />
      <ProcessPreview />
      <WhyUs />
      <Future />
      <FinalCta />
      <RevealObserver />
    </>
  );
}
