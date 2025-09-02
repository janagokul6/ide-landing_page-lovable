import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code, Zap, Globe } from "lucide-react";
import heroImage from "@/assets/hero-code-editor.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 bg-gradient-glow opacity-20 animate-float" />
      <div className="absolute top-20 left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-glow" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-glow" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <Badge variant="secondary" className="glass px-4 py-2">
                <Zap className="w-4 h-4 mr-2" />
                Real-time Development
              </Badge>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Code in the{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent animate-glow">
                  Browser
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Experience the future of web development with our powerful browser-based editor. 
                Build React, Next.js, and Express.js projects with real-time preview, 
                intelligent autocomplete, and collaborative coding features.
              </p>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-3">
              {["React + Vite", "Next.js 14+", "Express.js", "TypeScript", "Tailwind CSS", "Node.js"].map((tech, index) => (
                <Badge 
                  key={tech} 
                  variant="outline" 
                  className="glass px-3 py-1 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Code className="w-3 h-3 mr-1" />
                  {tech}
                </Badge>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                variant="hero" 
                size="xl" 
                className="group"
              >
                <Globe className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Start New Project
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="glass" 
                size="xl"
              >
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/30">
              <div className="text-center space-y-1">
                <div className="text-2xl font-bold text-primary">50k+</div>
                <div className="text-sm text-muted-foreground">Projects Created</div>
              </div>
              <div className="text-center space-y-1">
                <div className="text-2xl font-bold text-accent">99.9%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
              <div className="text-center space-y-1">
                <div className="text-2xl font-bold text-primary-glow">5ms</div>
                <div className="text-sm text-muted-foreground">Latency</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-float">
            <div className="relative rounded-2xl overflow-hidden glass border border-code-border">
              <img 
                src={heroImage} 
                alt="Browser-based code editor with real-time preview showing React development environment"
                className="w-full h-auto"
              />
              
              {/* Overlay effects */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              
              {/* Floating elements */}
              <div className="absolute top-4 right-4 glass rounded-lg px-3 py-2 text-sm font-mono">
                <span className="text-syntax-keyword">const</span>{" "}
                <span className="text-syntax-string">magic</span> = 
                <span className="text-syntax-keyword"> true</span>
              </div>
              
              <div className="absolute bottom-4 left-4 glass rounded-lg px-3 py-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-syntax-string rounded-full animate-pulse" />
                  <span>Building...</span>
                </div>
              </div>
            </div>
            
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl -z-10 animate-glow" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;