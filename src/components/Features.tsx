import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Monitor, 
  Zap, 
  Globe, 
  Code2, 
  Palette, 
  Terminal,
  GitBranch,
  Smartphone
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Monitor,
      title: "Real-time Preview",
      description: "See your changes instantly as you code with live hot-reload functionality.",
      badge: "Instant",
      color: "text-primary"
    },
    {
      icon: Code2,
      title: "Multi-Framework Support",
      description: "Work with React + Vite, Next.js 14+, and Express.js in one unified environment.",
      badge: "Flexible",
      color: "text-accent"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized build tools and cloud infrastructure for maximum performance.",
      badge: "Fast",
      color: "text-primary-glow"
    },
    {
      icon: Globe,
      title: "Live Collaboration",
      description: "Real-time collaborative editing with voice chat, shared cursors, and instant sync.",
      badge: "Team",
      color: "text-accent-glow"
    },
    {
      icon: Terminal,
      title: "Full Terminal Access",
      description: "Complete terminal access with npm, yarn, and all your favorite CLI tools.",
      badge: "Pro",
      color: "text-syntax-keyword"
    },
    {
      icon: GitBranch,
      title: "Git Integration",
      description: "Built-in Git support with GitHub integration for seamless version control.",
      badge: "Sync",
      color: "text-syntax-string"
    },
    {
      icon: Palette,
      title: "Rich Extensions",
      description: "Extensive marketplace with themes, extensions, and productivity tools.",
      badge: "Custom",
      color: "text-syntax-number"
    },
    {
      icon: Smartphone,
      title: "Mobile Responsive",
      description: "Code anywhere, anytime with our mobile-optimized development environment.",
      badge: "Mobile",
      color: "text-primary"
    }
  ];

  return (
    <section className="py-24 relative">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="glass px-4 py-2 mb-4">
            <Code2 className="w-4 h-4 mr-2" />
            Features
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold">
            Everything you need to{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              build faster
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional-grade development tools with the convenience of browser-based coding.
            No setup required, just pure productivity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            
            return (
              <Card 
                key={feature.title}
                className="glass border-border/30 hover:border-primary/50 transition-all duration-300 hover:scale-105 group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl bg-gradient-card border border-code-border ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto border border-border/30">
            <h3 className="text-2xl font-bold mb-4">
              Ready to start building?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of developers who've made the switch to browser-based development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <code className="bg-code-bg border border-code-border rounded-lg px-4 py-2 text-sm font-mono">
                <span className="text-syntax-comment"># No installation needed</span>
              </code>
              <code className="bg-code-bg border border-code-border rounded-lg px-4 py-2 text-sm font-mono">
                <span className="text-syntax-keyword">npm create</span>{" "}
                <span className="text-syntax-string">your-app</span>
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;