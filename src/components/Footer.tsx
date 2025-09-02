import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code2, Github, Twitter, MessageCircle, Heart } from "lucide-react";

const Footer = () => {
  const footerSections = [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "Templates", href: "#templates" },
        { label: "Pricing", href: "#pricing" },
        { label: "Changelog", href: "#changelog" },
      ]
    },
    {
      title: "Developers",
      links: [
        { label: "Documentation", href: "#docs" },
        { label: "API Reference", href: "#api" },
        { label: "Examples", href: "#examples" },
        { label: "Tutorials", href: "#tutorials" },
      ]
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", href: "#help" },
        { label: "Community", href: "#community" },
        { label: "Contact", href: "#contact" },
        { label: "Status", href: "#status" },
      ]
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#about" },
        { label: "Blog", href: "#blog" },
        { label: "Careers", href: "#careers" },
        { label: "Privacy", href: "#privacy" },
      ]
    }
  ];

  return (
    <footer className="relative border-t border-border/30 bg-gradient-to-b from-background to-code-bg">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-glow opacity-10" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-gradient-primary">
                <Code2 className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-bold">CodeSpace</h2>
                <Badge variant="secondary" className="text-xs mt-1">
                  Browser IDE Platform
                </Badge>
              </div>
            </div>
            
            <p className="text-muted-foreground leading-relaxed max-w-md">
              The most powerful browser-based development environment. 
              Build React, Next.js, and Express.js applications with 
              real-time preview, intelligent code completion, and seamless collaboration.
            </p>

            {/* Social Links */}
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="glass">
                <Github className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="glass">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="glass">
                <MessageCircle className="w-5 h-5" />
              </Button>
            </div>

            {/* Newsletter */}
            <div className="space-y-3">
              <h3 className="font-semibold">Stay updated</h3>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button variant="cta" size="sm">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="font-semibold text-foreground">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="py-8 border-t border-border/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 CodeSpace. Built with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>by developers, for developers.</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#terms" className="hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#privacy" className="hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#cookies" className="hover:text-foreground transition-colors">
                Cookies
              </a>
              <Badge variant="outline" className="text-xs">
                v2.1.0
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;