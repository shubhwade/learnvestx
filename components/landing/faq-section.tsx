'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Do I use real money to trade?",
    answer: <>No. LearnVestX is a completely simulated environment. We provide you with <span className="font-sans">₹</span>1,00,000 in virtual capital to practice trading without any financial risk.</>
  },
  {
    question: "Is the market data real?",
    answer: "Yes, we use live market data from the NSE and BSE. Your virtual trades are executed at actual market prices, giving you a realistic trading experience."
  },
  {
    question: "Is this for beginners or advanced traders?",
    answer: "Both! Beginners can use our interactive micro-lessons to learn the basics, while advanced traders can use the simulator to forward-test new strategies without risking capital."
  },
  {
    question: "Can I trade options or futures?",
    answer: "Currently, our simulator supports equity delivery and intraday trading. Derivatives (F&O) support is coming in our next major update."
  },
  {
    question: "How does the global leaderboard work?",
    answer: "Your portfolio's performance is ranked against other users on our platform. The leaderboard resets monthly, giving everyone a fresh chance to compete for the top spot."
  }
];

export function FaqSection() {
  return (
    <motion.section 
      id="faq" 
      className="bg-background w-full overflow-hidden"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
      }}
    >
      <div className="max-w-7xl mx-auto px-6 border-x border-b border-border w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3">
           <div className="border-b border-border py-12 lg:pr-8 lg:border-r lg:border-b-0 lg:py-16 flex flex-col justify-start">
               <h2 className="text-foreground text-3xl tracking-tight md:text-4xl lg:text-5xl font-display font-semibold mb-6">
                 Frequently Asked Questions
               </h2>
               <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                 Find answers to common questions about LearnVestX's simulator, features, and capabilities.
               </p>
               <div>
                 <button className="h-10 px-6 rounded border border-border bg-background text-foreground hover:bg-accent font-semibold transition-colors">
                   Read more
                 </button>
               </div>
           </div>
           <div className="lg:col-span-2 text-left py-12 lg:pl-8 lg:py-16">
               <Accordion className="w-full">
                 {faqs.map((faq, index) => (
                   <AccordionItem key={index} value={`item-${index}`} className="border-border py-2">
                     <AccordionTrigger className="text-left text-lg md:text-xl font-medium hover:text-primary transition-colors hover:no-underline">
                       {faq.question}
                     </AccordionTrigger>
                     <AccordionContent className="text-muted-foreground text-base md:text-lg leading-relaxed">
                       {faq.answer}
                     </AccordionContent>
                   </AccordionItem>
                 ))}
               </Accordion>
           </div>
        </div>
      </div>
    </motion.section>
  );
}
