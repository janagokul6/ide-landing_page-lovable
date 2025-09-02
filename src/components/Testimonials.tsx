import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Star,
  Quote,
  Building2,
  Users
} from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Senior Frontend Developer",
      company: "TechCorp",
      content: "CodeSpace has completely transformed our development workflow. The real-time collaboration features are incredible - our team can work together seamlessly from anywhere in the world.",
      rating: 5,
      initials: "SC",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      name: "Marcus Rodriguez",
      role: "Full Stack Engineer",
      company: "StartupXYZ",
      content: "The browser-based environment is so fast and responsive. I love how I can switch between React and Express.js projects without any setup. It's like magic!",
      rating: 5,
      initials: "MR",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      name: "Emily Johnson",
      role: "Lead Developer",
      company: "InnovateLab",
      content: "What impressed me most is the intelligent code completion. It understands context better than any IDE I've used. The AI suggestions have saved me hours of development time.",
      rating: 5,
      initials: "EJ",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      name: "David Park",
      role: "CTO",
      company: "WebSolutions",
      content: "We migrated our entire team to CodeSpace last month. The productivity boost has been remarkable. Our developers can focus on coding instead of environment setup.",
      rating: 5,
      initials: "DP",
      gradient: "from-orange-500 to-red-500"
    },
    {
      name: "Alex Thompson",
      role: "Freelance Developer",
      company: "Independent",
      content: "As a freelancer, I work on many different projects. CodeSpace lets me spin up any environment instantly. The time savings are incredible for my business.",
      rating: 5,
      initials: "AT",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      name: "Lisa Wang",
      role: "Product Manager",
      company: "DevTools Inc",
      content: "The collaboration features have improved our team communication by 10x. Developers and designers can now work together in real-time on the same codebase.",
      rating: 5,
      initials: "LW",
      gradient: "from-teal-500 to-blue-500"
    }
  ];

  const companies = [
    { name: "TechCorp", employees: "10,000+" },
    { name: "StartupXYZ", employees: "50+" },
    { name: "InnovateLab", employees: "500+" },
    { name: "WebSolutions", employees: "1,000+" },
    { name: "DevTools Inc", employees: "2,500+" },
    { name: "CodeMasters", employees: "300+" }
  ];

  return (
    <section className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="glass px-4 py-2 mb-4">
            <Users className="w-4 h-4 mr-2" />
            Testimonials
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold">
            Loved by developers{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              everywhere
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of developers who have transformed their workflow 
            with our browser-based development environment.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-primary">50K+</div>
            <div className="text-sm text-muted-foreground">Active Developers</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-accent">4.9/5</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-syntax-string">99.9%</div>
            <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-syntax-number">2.5M+</div>
            <div className="text-sm text-muted-foreground">Projects Created</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name}
              className="glass border-border/30 hover:border-primary/50 transition-all duration-300 group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 space-y-4">
                {/* Rating */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>

                {/* Quote */}
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-6 h-6 text-primary/30" />
                  <p className="text-sm leading-relaxed pl-4">
                    {testimonial.content}
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className={`bg-gradient-to-br ${testimonial.gradient} text-white font-semibold text-sm`}>
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role} • {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Companies Section */}
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <Badge variant="secondary" className="glass px-4 py-2">
              <Building2 className="w-4 h-4 mr-2" />
              Trusted by companies of all sizes
            </Badge>
            <h3 className="text-2xl font-bold">From startups to enterprises</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {companies.map((company, index) => (
              <Card 
                key={company.name}
                className="glass border-border/30 hover:border-primary/50 transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardContent className="p-4 text-center space-y-2">
                  <div className="w-12 h-12 mx-auto bg-gradient-card border border-code-border rounded-lg flex items-center justify-center text-primary font-bold text-sm group-hover:scale-110 transition-transform">
                    {company.name.slice(0, 2)}
                  </div>
                  <div className="font-semibold text-sm group-hover:text-primary transition-colors">
                    {company.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {company.employees} employees
                  </div>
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
                <h3 className="text-2xl font-bold">Join the community</h3>
                <p className="text-muted-foreground">
                  Become part of a growing community of developers who are building 
                  the future of web development together.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="hero" size="lg">
                    Start Your Free Trial
                  </Button>
                  <Button variant="glass" size="lg">
                    Join Discord Community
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

export default Testimonials;