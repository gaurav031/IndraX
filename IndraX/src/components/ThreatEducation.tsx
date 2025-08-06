import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Eye, Mic, Users, TrendingUp, Info } from "lucide-react";

const ThreatEducation = () => {
  const threats = [
    {
      icon: Eye,
      title: "Video Deepfakes",
      description: "AI-generated fake videos that replace a person's face with someone else's, often used to impersonate trusted individuals.",
      riskLevel: "High",
      prevention: "Real-time facial analysis and expression verification"
    },
    {
      icon: Mic,
      title: "Voice Cloning",
      description: "Sophisticated AI that mimics someone's voice patterns to create convincing fake audio during phone calls.",
      riskLevel: "Critical",
      prevention: "Multi-modal audio analysis and voice pattern verification"
    },
    {
      icon: Users,
      title: "Social Engineering",
      description: "Psychological manipulation combined with fake credentials to gain trust and extract sensitive information.",
      riskLevel: "High",
      prevention: "Identity verification and educational awareness"
    },
    {
      icon: TrendingUp,
      title: "Emerging Threats",
      description: "New AI-powered deception techniques that combine multiple technologies for more convincing fraud attempts.",
      riskLevel: "Evolving",
      prevention: "Continuous AI model updates and threat intelligence"
    }
  ];

  const stats = [
    { label: "Deepfake incidents in 2024", value: "15,000+", trend: "+300%" },
    { label: "Financial losses prevented", value: "$2.5M", trend: "Monthly" },
    { label: "Detection accuracy", value: "99.7%", trend: "Real-time" },
    { label: "Users protected", value: "50K+", trend: "Growing" }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Understanding Digital Threats
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Education is your first line of defense. Learn about the evolving landscape 
            of digital deception and how IndraX protects you.
          </p>
        </div>
        
        {/* Threat Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-card transition-all duration-300">
              <CardHeader className="pb-3">
                <CardTitle className="text-3xl font-bold text-primary">{stat.value}</CardTitle>
                <CardDescription className="text-sm">{stat.label}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-accent font-medium">{stat.trend}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Threat Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {threats.map((threat, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                      <threat.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{threat.title}</CardTitle>
                      <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                        threat.riskLevel === 'Critical' ? 'bg-destructive/10 text-destructive' :
                        threat.riskLevel === 'High' ? 'bg-warning/10 text-warning' :
                        'bg-primary/10 text-primary'
                      }`}>
                        {threat.riskLevel} Risk
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {threat.description}
                </p>
                <div className="p-3 bg-success/10 rounded-lg border border-success/20">
                  <div className="flex items-start">
                    <Info className="w-4 h-4 text-success mt-0.5 mr-2 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-success mb-1">IndraX Protection</div>
                      <div className="text-sm text-muted-foreground">{threat.prevention}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Educational CTA */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20">
          <AlertTriangle className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Stay Informed, Stay Protected</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Digital threats evolve rapidly. IndraX not only protects you but also educates you 
            about emerging risks and best practices for digital safety.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="security" size="lg">
              Start Free Security Assessment
            </Button>
            <Button variant="outline" size="lg">
              Download Security Guide
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThreatEducation;