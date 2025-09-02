import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  Users, 
  Clock, 
  FileCode,
  TrendingUp,
  Cpu,
  Zap,
  Shield
} from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.png";

const Analytics = () => {
  const stats = [
    { 
      icon: FileCode, 
      value: "2.5M+", 
      label: "Lines of Code", 
      trend: "+23%",
      color: "text-primary"
    },
    { 
      icon: Users, 
      value: "50K+", 
      label: "Active Developers", 
      trend: "+31%",
      color: "text-accent"
    },
    { 
      icon: Clock, 
      value: "99.2%", 
      label: "Uptime Record", 
      trend: "+0.1%",
      color: "text-syntax-string"
    },
    { 
      icon: TrendingUp, 
      value: "5ms", 
      label: "Avg Response", 
      trend: "-12%",
      color: "text-syntax-number"
    }
  ];

  const features = [
    {
      icon: Cpu,
      title: "High Performance",
      description: "Optimized for speed with efficient resource usage",
      progress: 95
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade encryption and security protocols",
      progress: 99
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Sub-second response times for all operations",
      progress: 98
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Live monitoring and performance insights",
      progress: 92
    }
  ];

  return (
    <section className="py-24 relative">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:20px_20px] opacity-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="glass px-4 py-2 mb-4">
            <BarChart3 className="w-4 h-4 mr-2" />
            Platform Analytics
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold">
            Trusted by developers{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              worldwide
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how our platform empowers teams to build faster, collaborate better, 
            and deliver exceptional results with real-time insights.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 animate-slide-up">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card 
                  key={stat.label}
                  className="glass border-border/30 hover:border-primary/50 transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-card border border-code-border ${stat.color} mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                      <Badge variant="outline" className="text-xs">
                        {stat.trend}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Dashboard Preview */}
          <div className="relative animate-float">
            <div className="relative rounded-2xl overflow-hidden glass border border-code-border">
              <img 
                src={dashboardPreview} 
                alt="Real-time analytics dashboard showing development metrics, team collaboration stats, and performance insights"
                className="w-full h-auto"
              />
              
              {/* Live indicators */}
              <div className="absolute top-4 left-4 glass rounded-lg px-3 py-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span>Live Dashboard</span>
                </div>
              </div>
              
              <div className="absolute top-4 right-4 glass rounded-lg px-3 py-2 text-sm">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  <span>Real-time Data</span>
                </div>
              </div>
            </div>
            
            <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl -z-10 animate-glow" />
          </div>
        </div>

        {/* Performance Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={feature.title}
                className="glass border-border/30 hover:border-primary/50 transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-gradient-card border border-code-border text-primary group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold text-primary">{feature.progress}%</span>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                    
                    <Progress value={feature.progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom insight */}
        <div className="mt-16 text-center">
          <Card className="glass max-w-3xl mx-auto border-border/30">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Global Support</div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-bold">Enterprise Ready</h3>
                  <p className="text-muted-foreground text-sm">
                    Built for scale with enterprise-grade security, 
                    compliance, and dedicated support.
                  </p>
                </div>
                
                <Button variant="hero" size="lg">
                  Contact Sales
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Analytics;