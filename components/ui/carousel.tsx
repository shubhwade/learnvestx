import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export interface Report {
  id: string;
  quarter: string;
  period: string;
  imageSrc: string;
  isNew?: boolean;
}

interface ShareholderReportsProps {
  reports: Report[];
  title?: string;
  subtitle?: string;
  className?: string;
}

export const ShareholderReports = React.forwardRef<
  HTMLDivElement,
  ShareholderReportsProps
>(
  (
    {
      reports,
      title = "Shareholders' Letter and Results",
      subtitle = "Powering India's changing lifestyles",
      className,
      ...props
    },
    ref
  ) => {
    const scrollContainerRef = React.useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = React.useState(false);
    const [canScrollRight, setCanScrollRight] = React.useState(true);

    const checkScrollability = React.useCallback(() => {
      const container = scrollContainerRef.current;

      if (!container) {
        return;
      }

      const { scrollLeft, scrollWidth, clientWidth } = container;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }, []);

    React.useEffect(() => {
      const container = scrollContainerRef.current;

      if (!container) {
        return;
      }

      checkScrollability();
      container.addEventListener("scroll", checkScrollability);

      return () => {
        container.removeEventListener("scroll", checkScrollability);
      };
    }, [reports, checkScrollability]);

    const scroll = (direction: "left" | "right") => {
      const container = scrollContainerRef.current;

      if (!container) {
        return;
      }

      const scrollAmount = container.clientWidth * 0.8;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-7xl mx-auto py-8", className)}
        aria-labelledby="reports-heading"
        {...props}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 mb-6">
          <div>
            <h2
              id="reports-heading"
              className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              {title}
            </h2>
            <p className="mt-2 text-sm text-white/60">{subtitle}</p>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
              className={cn(
                "p-2 rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10"
              )}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll right"
              className={cn(
                "p-2 rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10"
              )}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory space-x-4 md:space-x-6 px-4 sm:px-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reports.map((report) => (
            <div
              key={report.id}
              className="flex-shrink-0 w-[240px] sm:w-[280px] snap-start"
            >
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 mb-3 transition-all duration-300 ease-in-out group-hover:shadow-[0_20px_60px_rgba(37,99,235,0.25)] group-hover:-translate-y-1 w-full h-[320px] sm:h-[380px]">
                  <Image
                    src={report.imageSrc}
                    alt={`Report for ${report.quarter}`}
                    fill
                    sizes="(max-width: 640px) 240px, 280px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 flex flex-col justify-between text-white">
                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/90">
                        Shareholders' Letter and Results
                      </h3>
                      <p className="mt-2 text-xs text-white/80">{report.period}</p>
                    </div>
                    <p className="text-sm font-medium text-white">{subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 px-1">
                  <h4 className="font-semibold text-white text-sm sm:text-base">
                    {report.quarter}
                  </h4>
                  {report.isNew && (
                    <span className="text-[11px] font-semibold bg-blue-500 text-white px-2 py-0.5 rounded-full">
                      NEW
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
);

ShareholderReports.displayName = "ShareholderReports";
