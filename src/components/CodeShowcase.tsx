import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Play, 
  Copy, 
  Download,
  ChevronRight,
  Sparkles
} from "lucide-react";
import codeShowcase from "@/assets/code-showcase.png";

const CodeShowcase = () => {
  const codeExamples = [
    {
      title: "React Component",
      language: "JSX",
      code: `function WelcomeCard({ user }) {
  const [isVisible, setIsVisible] = useState(false);
  
  return (
    <div className="card animate-slide-up">
      <h2>Welcome, {user.name}!</h2>
      <p>Ready to start coding?</p>
    </div>
  );
}`,
      color: "text-accent"
    },
    {
      title: "Express API",
      language: "JS",
      code: `app.get('/api/projects', async (req, res) => {
  const projects = await Project.findAll({
    where: { userId: req.user.id },
    include: ['collaborators', 'files']
  });
  
  res.json({ projects, total: projects.length });
});`,
      color: "text-primary"
    },
    {
      title: "TypeScript Interface",
      language: "TS",
      code: `interface ProjectConfig {
  name: string;
  framework: 'react' | 'nextjs' | 'express';
  features: Feature[];
  settings: {
    autoSave: boolean;
    livePreview: boolean;
    collaboration: boolean;
  };
}`,
      color: "text-syntax-keyword"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="glass px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Live Code Examples
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold">
            Write beautiful code with{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              intelligent assistance
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience next-generation code completion, real-time error detection, 
            and smart refactoring tools that understand your intent.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Code Examples */}
          <div className="space-y-6 animate-slide-up">
            {codeExamples.map((example, index) => (
              <Card 
                key={example.title}
                className="glass border-border/30 hover:border-primary/50 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={`${example.color} border-current`}>
                        {example.language}
                      </Badge>
                      <h3 className="font-semibold">{example.title}</h3>
                    </div>
                    
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Play className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <pre className="bg-code-bg border border-code-border rounded-lg p-4 text-sm font-mono overflow-x-auto">
                    <code className="text-foreground whitespace-pre">
                      {example.code}
                    </code>
                  </pre>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Showcase Image */}
          <div className="relative animate-float">
            <div className="relative rounded-2xl overflow-hidden glass border border-code-border">
              <img 
                src={codeShowcase} 
                alt="Advanced code editor showing multiple files with syntax highlighting, autocomplete, and collaborative features"
                className="w-full h-auto"
              />
              
              {/* Interactive overlays */}
              <div className="absolute top-4 left-4 flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" />
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              </div>
              
              <div className="absolute top-4 right-4 glass rounded-lg px-3 py-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                  <span>3 developers coding</span>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 glass rounded-lg px-3 py-2 text-sm">
                <div className="flex items-center gap-2 text-syntax-string">
                  <Sparkles className="w-4 h-4" />
                  <span>AI suggestions: 12</span>
                </div>
              </div>
            </div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-2xl -z-10 animate-glow" />
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Card className="glass max-w-2xl mx-auto border-border/30">
            <CardContent className="p-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Try it yourself</h3>
                <p className="text-muted-foreground">
                  Experience the power of intelligent code completion and real-time collaboration.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="hero" size="lg" className="group">
                    Start Coding Now
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="glass" size="lg">
                    <Download className="w-5 h-5 mr-2" />
                    VS Code Extension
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

export default CodeShowcase;