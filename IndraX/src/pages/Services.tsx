import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Video, 
  Phone, 
  Smartphone, 
  Globe, 
  Mic, 
  GraduationCap, 
  Lock,
  CheckCircle,
  ArrowRight,
  Zap,
  Users,
  Clock
} from "lucide-react";

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Real-Time Deepfake Detection",
      description: "Advanced AI-powered detection during live video calls",
      icon: Video,
      features: [
        "Live video call analysis",
        "Instant threat alerts",
        "99.7% accuracy rate",
        "Works with Zoom, Meet, Teams"
      ],
      pricing: "Starting at $29/month",
      category: "Video Security",
      highlight: "Most Popular"
    },
    {
      id: 2,
      title: "Government Caller Verification",
      description: "Verify official government and institutional calls instantly",
      icon: Phone,
      features: [
        "Real-time number verification",
        "Department validation",
        "Official caller database",
        "Instant fraud alerts"
      ],
      pricing: "Starting at $19/month",
      category: "Call Security"
    },
    {
      id: 3,
      title: "Cross-Platform Protection",
      description: "Seamless security across web, mobile, and video platforms",
      icon: Smartphone,
      features: [
        "Web browser extension",
        "Mobile app protection",
        "Video call integration",
        "Universal compatibility"
      ],
      pricing: "Starting at $39/month",
      category: "Platform Security"
    },
    {
      id: 4,
      title: "Multi-Modal Audio Analysis",
      description: "Detect voice cloning and audio manipulation",
      icon: Mic,
      features: [
        "Voice cloning detection",
        "Audio manipulation alerts",
        "Real-time processing",
        "Speaker verification"
      ],
      pricing: "Starting at $24/month",
      category: "Audio Security"
    },
    {
      id: 5,
      title: "Security Education Platform",
      description: "Learn to identify and prevent digital threats",
      icon: GraduationCap,
      features: [
        "Interactive tutorials",
        "Threat simulation",
        "Regular updates",
        "Expert guidance"
      ],
      pricing: "Starting at $14/month",
      category: "Education"
    },
    {
      id: 6,
      title: "Enterprise Privacy Suite",
      description: "End-to-end encryption with zero data retention",
      icon: Lock,
      features: [
        "End-to-end encryption",
        "Zero data retention",
        "Privacy compliance",
        "Secure infrastructure"
      ],
      pricing: "Custom pricing",
      category: "Privacy & Security",
      highlight: "Enterprise"
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Real-time processing with millisecond response times"
    },
    {
      icon: Users,
      title: "24/7 Support",
      description: "Round-the-clock expert assistance for all users"
    },
    {
      icon: Clock,
      title: "Always Updated",
      description: "Continuous threat database updates and AI improvements"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            Complete Protection Suite
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            IndraX Security Services
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Comprehensive digital security solutions to protect you from deepfakes, 
            fraudulent calls, and emerging digital threats.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={service.id} 
                className="relative hover-scale transition-all duration-300 hover:shadow-lg border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {service.highlight && (
                  <Badge 
                    className="absolute -top-2 left-4 bg-primary text-primary-foreground"
                  >
                    {service.highlight}
                  </Badge>
                )}
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="outline">{service.category}</Badge>
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-primary">
                      {service.pricing}
                    </span>
                    <Button size="sm" className="group">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose IndraX?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Industry-leading security solutions backed by cutting-edge AI technology
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="p-4 rounded-full bg-primary/10 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <benefit.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Secure Your Digital Life?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of users who trust IndraX to protect them from digital threats.
              Start with our free trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;