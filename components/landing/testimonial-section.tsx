'use client';

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const testimonials = [
  {
    company: "MetaGroup",
    name: "Maya Chen",
    date: "January 1, 2024",
    body: "Aspect has transformed how we understand our users. The insights we get are unparalleled, and the platform is incredibly intuitive to use."
  },
  {
    company: "Triton",
    name: "Marcus Johnson",
    date: "January 1, 2024",
    body: "We've seen a 40% increase in retention since we started using Aspect. It's the best tool we've ever used."
  },
  {
    company: "Aspect",
    name: "Sarah Williams",
    date: "January 1, 2024",
    body: "The level of detail we get from Aspect is mind-blowing. It's like having a full data team at our fingertips."
  },
  {
    company: "Groovehq",
    name: "David Lee",
    date: "January 1, 2024",
    body: "I can't imagine running our business without Aspect. It's the central hub for all our decision-making."
  }
];

export function TestimonialSection() {
  return (
    <section className="bg-background overflow-hidden px-2.5 lg:px-0">
      <div className="border-border container max-w-7xl mx-auto flex flex-col items-center justify-center gap-6 overflow-hidden border border-t-0 py-12 text-center md:py-20">
        <h2 className="text-foreground text-3xl tracking-tight text-balance md:text-4xl lg:text-5xl font-display font-semibold">
          What Our Customers Are Saying
        </h2>
        <p className="text-muted-foreground max-w-2xl text-base px-4">
          Don't just take our word for it—hear from our customers who are building better products, understanding their users, and growing their business.
        </p>
        <div className="border-border mt-4 flex items-center justify-center gap-2 rounded-full border px-4 py-2">
          <div className="flex items-center justify-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="text-[#8B5CF6] w-3 h-3 fill-[#8B5CF6]" />
            ))}
          </div>
          <div className="bg-border h-4 w-[1px]"></div>
          <p className="text-foreground text-xs font-semibold uppercase tracking-wider">Real Results.</p>
        </div>
      </div>

      <div className="bg-card border-border container max-w-7xl mx-auto grid overflow-hidden border-r border-l p-0 lg:grid-cols-2">
        {testimonials.map((review, idx) => (
          <div 
            key={idx} 
            className={cn(
              "border-border border-b",
              idx % 2 === 0 ? "lg:border-r" : ""
            )}
          >
            <div className="flex min-h-[350px] flex-col justify-between gap-8 px-8 py-12 transition-colors hover:bg-background/20">
              <div>
                <div className="flex items-center gap-2 font-display font-bold text-lg text-foreground mb-6">
                  <div className="w-5 h-5 bg-foreground rounded-sm"></div>
                  {review.company}
                </div>
                <p className="text-foreground text-xl leading-relaxed font-medium">
                  "{review.body}"
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-border flex items-center justify-center text-muted-foreground font-semibold">
                  {review.name.charAt(0)}
                </div>
                <div className="ml-4 text-left">
                  <p className="text-foreground font-medium text-sm">{review.name}</p>
                  <p className="text-muted-foreground text-xs mt-0.5">{review.date}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
