import { Button } from "@/components/ui/button";
import { Shield, Video, Phone, Brain, Eye, Lock } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 to-background/85" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Logo/Brand */}
          <div className="flex items-center justify-center mb-8">
            <Shield className="w-12 h-12 text-primary mr-3" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              IndraX
            </h1>
          </div>
          
          {/* Main Headline */}
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Real-Time Protection
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Against Deepfakes
            </span>
          </h2>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            The world's first integrated solution for real-time deepfake detection in live video calls 
            and government caller verification. Protect yourself before damage is done.
          </p>
          
          {/* Features Icons */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10 max-w-2xl mx-auto">
            <div className="flex flex-col items-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
              <Video className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-medium">Live Detection</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
              <Phone className="w-8 h-8 text-accent mb-2" />
              <span className="text-sm font-medium">Call Verification</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
              <Brain className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-medium">AI-Powered</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
              <Eye className="w-8 h-8 text-accent mb-2" />
              <span className="text-sm font-medium">Multi-Modal</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
              <Lock className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-medium">Privacy-First</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
              <Shield className="w-8 h-8 text-accent mb-2" />
              <span className="text-sm font-medium">Cross-Platform</span>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              Start Protection Now
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              Watch Demo
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">Trusted by security experts worldwide</p>
            <div className="flex items-center justify-center space-x-8 opacity-70">
              <div className="text-sm font-semibold">End-to-End Encrypted</div>
              <div className="text-sm font-semibold">Zero Data Retention</div>
              <div className="text-sm font-semibold">Real-Time Analysis</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Animation Elements */}
      <div className="absolute top-20 left-20 w-4 h-4 bg-primary/30 rounded-full animate-pulse" />
      <div className="absolute top-40 right-40 w-6 h-6 bg-accent/30 rounded-full animate-pulse delay-1000" />
      <div className="absolute bottom-40 left-40 w-3 h-3 bg-primary/30 rounded-full animate-pulse delay-2000" />
    </section>
  );
};

export default Hero;