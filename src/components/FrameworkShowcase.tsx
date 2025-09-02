import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Palette,
  Smartphone,
  Globe2,
  Code2,
  Layers,
  Box,
  Workflow,
  Database
} from "lucide-react";

const FrameworkShowcase = () => {
  const frameworks = [
    {
      name: "React + Vite",
      icon: "⚛️",
      description: "Lightning-fast development with HMR",
      features: ["Hot Module Replacement", "TypeScript Support", "Component Preview", "State Management"],
      color: "from-blue-500 to-cyan-500",
      badge: "Popular"
    },
    {
      name: "Next.js 14+",
      icon: "▲",
      description: "Full-stack React with App Router",
      features: ["App Router", "Server Components", "API Routes", "Static Generation"],
      color: "from-gray-800 to-gray-600",
      badge: "Full-Stack"
    },
    {
      name: "Express.js",
      icon: "🚀",
      description: "Fast, minimalist web framework",
      features: ["RESTful APIs", "Middleware Support", "Template Engines", "Real-time WebSockets"],
      color: "from-green-500 to-emerald-500",
      badge: "Backend"
    }
  ];

  const tools = [
    { icon: Palette, name: "Tailwind CSS", category: "Styling" },
    { icon: Code2, name: "TypeScript", category: "Language" },
    { icon: Database, name: "Prisma ORM", category: "Database" },
    { icon: Workflow, name: "GitHub Actions", category: "CI/CD" },
    { icon: Layers, name: "Docker", category: "Container" },
    { icon: Globe2, name: "GraphQL", category: "API" },
    { icon: Box, name: "Webpack", category: "Bundler" },
    { icon: Smartphone, name: "PWA", category: "Mobile" }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-code-bg via-background to-code-bg" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="glass px-4 py-2 mb-4">
            <Layers className="w-4 h-4 mr-2" />
            Supported Frameworks
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold">
            Build with your{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              favorite stack
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from the most popular frameworks and tools, all optimized 
            for browser-based development with zero configuration required.
          </p>
        </div>

        {/* Framework Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {frameworks.map((framework, index) => (
            <Card 
              key={framework.name}
              className="glass border-border/30 hover:border-primary/50 transition-all duration-500 group overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-8 relative">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${framework.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
                
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{framework.icon}</div>
                      <div>
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                          {framework.name}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {framework.description}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {framework.badge}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                      Key Features
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {framework.features.map((feature) => (
                        <div 
                          key={feature}
                          className="flex items-center gap-2 text-sm"
                        >
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button 
                    variant="ghost" 
                    className="w-full group-hover:bg-primary/10 transition-colors"
                  >
                    Start with {framework.name}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tools & Integrations */}
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h3 className="text-3xl font-bold">
              Powerful integrations & tools
            </h3>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Everything you need is pre-configured and ready to use
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {tools.map((tool, index) => {
              const IconComponent = tool.icon;
              return (
                <Card 
                  key={tool.name}
                  className="glass border-border/30 hover:border-primary/50 transition-all duration-300 group animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardContent className="p-4 text-center space-y-3">
                    <div className="flex flex-col items-center">
                      <div className="p-3 rounded-xl bg-gradient-card border border-code-border text-primary group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="font-semibold text-sm group-hover:text-primary transition-colors">
                        {tool.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {tool.category}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Template Gallery */}
        <div className="mt-24 text-center">
          <Card className="glass max-w-4xl mx-auto border-border/30">
            <CardContent className="p-12">
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge variant="secondary" className="glass">
                    Coming Soon
                  </Badge>
                  <h3 className="text-3xl font-bold">Template Gallery</h3>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Start with professionally designed templates for common use cases. 
                    E-commerce, portfolios, dashboards, and more - all optimized for your chosen framework.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
                  {["Dashboard", "E-commerce", "Portfolio"].map((template) => (
                    <div 
                      key={template}
                      className="aspect-video rounded-lg bg-gradient-card border border-code-border flex items-center justify-center text-sm font-medium group-hover:scale-105 transition-transform"
                    >
                      {template}
                    </div>
                  ))}
                </div>

                <Button variant="hero" size="lg">
                  Browse Templates
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FrameworkShowcase;