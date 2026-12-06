import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Hero } from "@/components/landing/hero";
import { TickerTape } from "@/components/landing/ticker-tape";
import { Manifesto } from "@/components/landing/manifesto";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Features } from "@/components/landing/features";
import { SipPlayground } from "@/components/landing/sip-playground";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";

export default function LandingPage() {
  return (
    <div className="grain relative min-h-screen overflow-x-clip">
      <SmoothScroll />
      <SiteHeader />
      <main>
        <Hero />
        <TickerTape />
        <Manifesto />
        <HowItWorks />
        <Features />
        <SipPlayground />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
