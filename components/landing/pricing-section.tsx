import { Check } from 'lucide-react';

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    description: "Perfect for trying out Aspect.",
    buttonText: "Get started",
    buttonVariant: "outline",
    features: [
      "Up to 1,000 monthly active users",
      "Basic analytics",
      "Standard support",
      "1 seat"
    ]
  },
  {
    name: "Pro",
    price: "$49",
    period: "/mo",
    description: "For growing teams.",
    buttonText: "Get started",
    buttonVariant: "solid",
    features: [
      "Up to 10,000 monthly active users",
      "Advanced analytics",
      "Priority support",
      "5 seats"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large scale organizations.",
    buttonText: "Contact sales",
    buttonVariant: "outline",
    features: [
      "Unlimited monthly active users",
      "Custom analytics",
      "24/7 dedicated support",
      "Unlimited seats"
    ]
  }
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-background overflow-hidden px-2.5 lg:px-0">
      <div className="border-border container max-w-7xl mx-auto flex flex-col items-center justify-center gap-6 overflow-hidden border border-t-0 py-12 text-center md:py-20">
        <h2 className="text-foreground text-3xl tracking-tight text-balance md:text-4xl lg:text-5xl font-display font-semibold">
          Simple, transparent pricing
        </h2>
        <p className="text-muted-foreground max-w-2xl text-base px-4">
          Choose the plan that's right for your business. All plans include a 14-day free trial.
        </p>
      </div>

      <div className="bg-background border-border container max-w-7xl mx-auto grid overflow-hidden border-r border-l border-b p-0 lg:grid-cols-3">
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className={`border-border flex flex-col justify-between p-8 lg:p-12 transition-colors hover:bg-card/30 ${idx !== plans.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''}`}
          >
            <div>
              <h3 className="text-foreground text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-foreground text-4xl font-display font-bold">{plan.price}</span>
                {plan.period && <span className="text-muted-foreground text-base">{plan.period}</span>}
              </div>
              
              <button 
                className={`w-full h-10 px-4 rounded font-semibold transition-colors mb-8 ${
                  plan.buttonVariant === 'solid' 
                    ? 'bg-foreground text-background hover:bg-foreground/90' 
                    : 'bg-background border border-border text-foreground hover:bg-accent'
                }`}
              >
                {plan.buttonText}
              </button>

              <ul className="flex flex-col gap-4">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-sm text-foreground">
                    <Check className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
