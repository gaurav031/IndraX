import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Video, Phone, Brain, Globe, BookOpen } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Video,
      title: "Real-Time Deepfake Detection",
      description: "Advanced AI analyzes video calls in real-time, detecting manipulated content during live sessions on Zoom, Meet, and other platforms.",
      highlight: "Live Protection"
    },
    {
      icon: Phone,
      title: "Government Caller Verification",
      description: "Instantly verify if calls claiming to be from government departments are legitimate. Cross-reference caller IDs with official databases.",
      highlight: "Official Verification"
    },
    {
      icon: Globe,
      title: "Cross-Platform Integration",
      description: "Seamlessly works across web, mobile, and desktop. Direct integration with popular video calling platforms for maximum convenience.",
      highlight: "Universal Access"
    },
    {
      icon: Brain,
      title: "Multi-Modal AI Analysis",
      description: "Analyzes both audio and video streams to detect voice cloning, facial manipulation, and other sophisticated deepfake techniques.",
      highlight: "Comprehensive Detection"
    },
    {
      icon: BookOpen,
      title: "Educational Security Insights",
      description: "Learn about digital threats with simple explanations and visual indicators. Empowers users with knowledge to stay safe.",
      highlight: "User Education"
    },
    {
      icon: Shield,
      title: "Privacy-First Architecture",
      description: "End-to-end encryption with zero data retention. All analysis happens in real-time without storing personal content or call data.",
      highlight: "Complete Privacy"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Groundbreaking Security Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            IndraX combines cutting-edge AI technology with user-friendly design to provide 
            comprehensive protection against digital deception.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-2 bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-2">
                  {feature.highlight}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;