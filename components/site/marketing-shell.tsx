import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

/** Shared chrome for public pages: floating header, smooth scroll, footer. */
export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grain relative min-h-screen overflow-x-clip">
      <SmoothScroll />
      <SiteHeader />
      <div className="pt-28 sm:pt-32">{children}</div>
      <SiteFooter />
    </div>
  );
}
