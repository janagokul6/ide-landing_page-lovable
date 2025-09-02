import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Check,
  Sparkles,
  Crown,
  Zap,
  Users,
  Building2
} from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for learning and personal projects",
      icon: Zap,
      badge: "Popular",
      color: "text-accent",
      features: [
        "5 active projects",
        "React + Vite support",
        "Basic code completion",
        "Community support",
        "1GB storage",
        "Basic templates",
        "Public repositories only"
      ],
      cta: "Get Started Free",
      variant: "glass" as const
    },
    {
      name: "Pro",
      price: "$9",
      period: "/month",
      description: "For professional developers and small teams",
      icon: Sparkles,
      badge: "Best Value",
      color: "text-primary",
      featured: true,
      features: [
        "Unlimited projects",
        "All frameworks (React, Next.js, Express)",
        "AI-powered code completion",
        "Priority support",
        "50GB storage",
        "Premium templates",
        "Private repositories",
        "Real-time collaboration (5 users)",
        "Advanced debugging tools",
        "Custom domains"
      ],
      cta: "Start Pro Trial",
      variant: "hero" as const
    },
    {
      name: "Team",
      price: "$29",
      period: "/month",
      description: "For growing teams and organizations",
      icon: Users,
      badge: "Team",
      color: "text-syntax-string",
      features: [
        "Everything in Pro",
        "Unlimited team members",
        "Team management & permissions",
        "Advanced analytics",
        "SSO integration",
        "Custom branding",
        "Priority support",
        "Team templates",
        "Workflow automation",
        "API access"
      ],
      cta: "Start Team Trial",
      variant: "glass" as const
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with custom needs",
      icon: Building2,
      badge: "Enterprise",
      color: "text-syntax-number",
      features: [
        "Everything in Team",
        "Dedicated infrastructure",
        "On-premise deployment",
        "Custom integrations",
        "24/7 phone support",
        "Training & onboarding",
        "SLA guarantees",
        "Advanced security",
        "Compliance reports",
        "Dedicated account manager"
      ],
      cta: "Contact Sales",
      variant: "glass" as const
    }
  ];

  const faqs = [
    {
      question: "Can I switch plans anytime?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately."
    },
    {
      question: "Is there a free trial?",
      answer: "All paid plans come with a 14-day free trial. No credit card required to start."
    },
    {
      question: "What about data privacy?",
      answer: "Your code is private and secure. We use enterprise-grade encryption and never access your code without permission."
    },
    {
      question: "Do you offer student discounts?",
      answer: "Yes! Students get 50% off all plans with a valid student email address."
    }
  ];

  return (
    <section id="pricing" className="py-24 relative">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-code-bg via-background to-code-bg" />
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="glass px-4 py-2 mb-4">
            <Crown className="w-4 h-4 mr-2" />
            Pricing Plans
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold">
            Choose your{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              development plan
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start for free, scale as you grow. All plans include our core features 
            with no hidden fees or usage limits.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-4 gap-6 mb-16">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <Card 
                key={plan.name}
                className={`
                  ${plan.featured 
                    ? 'glass border-primary/50 relative overflow-hidden scale-105' 
                    : 'glass border-border/30 hover:border-primary/50'
                  } 
                  transition-all duration-300 group animate-slide-up
                `}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.featured && (
                  <div className="absolute inset-0 bg-gradient-primary opacity-5" />
                )}
                
                <CardHeader className="text-center space-y-4 relative">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className={`${plan.color} border-current`}>
                      {plan.badge}
                    </Badge>
                    <div className={`p-2 rounded-lg bg-gradient-card border border-code-border ${plan.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {plan.description}
                    </p>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="text-4xl font-bold">
                      {plan.price}
                      {plan.period && (
                        <span className="text-lg text-muted-foreground">
                          {plan.period}
                        </span>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6 relative">
                  <Button 
                    variant={plan.variant}
                    className="w-full"
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                  
                  <div className="space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <h3 className="text-3xl font-bold">Frequently asked questions</h3>
            <p className="text-muted-foreground">
              Everything you need to know about our pricing and features.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <Card 
                key={faq.question}
                className="glass border-border/30 hover:border-primary/50 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 space-y-3">
                  <h4 className="font-semibold">{faq.question}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Card className="glass max-w-2xl mx-auto border-border/30">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Still have questions?</h3>
                  <p className="text-muted-foreground">
                    Our team is here to help you choose the perfect plan for your needs.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="hero" size="lg">
                    Schedule a Demo
                  </Button>
                  <Button variant="glass" size="lg">
                    Contact Support
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Pricing;