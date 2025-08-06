import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  Pause, 
  Volume2, 
  Maximize, 
  Shield, 
  AlertTriangle, 
  CheckCircle,
  Video,
  Phone,
  Monitor,
  Smartphone
} from "lucide-react";

const Demo = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeDemo, setActiveDemo] = useState("video");

  const demoVideos = [
    {
      id: "video",
      title: "Live Video Call Protection",
      description: "See how IndraX detects deepfakes in real-time during video calls",
      thumbnail: "/api/placeholder/600/400",
      duration: "2:30",
      features: ["Real-time detection", "Instant alerts", "99.7% accuracy"]
    },
    {
      id: "phone",
      title: "Government Caller Verification",
      description: "Watch how we verify official government and institutional calls",
      thumbnail: "/api/placeholder/600/400",
      duration: "1:45",
      features: ["Number verification", "Department validation", "Fraud prevention"]
    },
    {
      id: "platform",
      title: "Cross-Platform Integration",
      description: "Experience seamless protection across all your devices",
      thumbnail: "/api/placeholder/600/400",
      duration: "3:15",
      features: ["Web integration", "Mobile app", "Universal compatibility"]
    }
  ];

  const threatExamples = [
    {
      type: "Deepfake Video",
      status: "Detected",
      confidence: "98.3%",
      description: "AI-generated face manipulation detected in video call",
      severity: "high"
    },
    {
      type: "Voice Cloning",
      status: "Blocked",
      confidence: "94.7%",
      description: "Artificial voice synthesis detected in audio stream",
      severity: "high"
    },
    {
      type: "Fake Government Call",
      status: "Flagged",
      confidence: "99.1%",
      description: "Unverified caller claiming government affiliation",
      severity: "critical"
    },
    {
      type: "Legitimate Call",
      status: "Verified",
      confidence: "99.8%",
      description: "Official government department confirmed",
      severity: "safe"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "text-red-500";
      case "high": return "text-orange-500";
      case "safe": return "text-green-500";
      default: return "text-muted-foreground";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
      case "high":
        return <AlertTriangle className="h-4 w-4" />;
      case "safe":
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Shield className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            Live Demo Experience
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            See IndraX in Action
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Experience our advanced threat detection technology through interactive demos 
            and real-world examples of digital security in action.
          </p>
        </div>
      </section>

      {/* Main Demo Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Tabs value={activeDemo} onValueChange={setActiveDemo} className="space-y-8">
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
              <TabsTrigger value="video" className="flex items-center space-x-2">
                <Video className="h-4 w-4" />
                <span>Video</span>
              </TabsTrigger>
              <TabsTrigger value="phone" className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>Phone</span>
              </TabsTrigger>
              <TabsTrigger value="platform" className="flex items-center space-x-2">
                <Monitor className="h-4 w-4" />
                <span>Platform</span>
              </TabsTrigger>
            </TabsList>

            {demoVideos.map((demo) => (
              <TabsContent key={demo.id} value={demo.id} className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Video Player */}
                  <Card className="overflow-hidden">
                    <div className="relative aspect-video bg-black rounded-t-lg">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            {isPlaying ? (
                              <Pause className="h-8 w-8" />
                            ) : (
                              <Play className="h-8 w-8" />
                            )}
                          </div>
                          <p className="text-sm opacity-75">Demo Video - {demo.duration}</p>
                        </div>
                      </div>
                      
                      {/* Video Controls */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between text-white">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-white hover:bg-white/20"
                            onClick={() => setIsPlaying(!isPlaying)}
                          >
                            {isPlaying ? (
                              <Pause className="h-5 w-5" />
                            ) : (
                              <Play className="h-5 w-5" />
                            )}
                          </Button>
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-white hover:bg-white/20"
                            >
                              <Volume2 className="h-5 w-5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-white hover:bg-white/20"
                            >
                              <Maximize className="h-5 w-5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{demo.title}</h3>
                      <p className="text-muted-foreground mb-4">{demo.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {demo.features.map((feature, index) => (
                          <Badge key={index} variant="secondary">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Demo Information */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <Shield className="h-5 w-5 text-primary" />
                          <span>Live Threat Detection</span>
                        </CardTitle>
                        <CardDescription>
                          Real-time analysis results from our AI security engine
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {threatExamples.map((threat, index) => (
                          <div 
                            key={index} 
                            className="flex items-center justify-between p-3 rounded-lg border border-border/50"
                          >
                            <div className="flex items-center space-x-3">
                              <div className={getSeverityColor(threat.severity)}>
                                {getSeverityIcon(threat.severity)}
                              </div>
                              <div>
                                <p className="font-medium text-sm">{threat.type}</p>
                                <p className="text-xs text-muted-foreground">{threat.description}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge 
                                variant={threat.severity === "safe" ? "default" : "destructive"}
                                className="text-xs"
                              >
                                {threat.status}
                              </Badge>
                              <p className="text-xs text-muted-foreground mt-1">
                                {threat.confidence}
                              </p>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Try It Yourself</CardTitle>
                        <CardDescription>
                          Experience IndraX protection with our interactive demo
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Button className="w-full">
                          Start Interactive Demo
                        </Button>
                        <Button variant="outline" className="w-full">
                          Download Trial Version
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Advanced Detection Capabilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered security engine provides comprehensive protection across all digital channels
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Video, title: "Video Analysis", desc: "Real-time deepfake detection" },
              { icon: Phone, title: "Call Verification", desc: "Government caller validation" },
              { icon: Monitor, title: "Web Protection", desc: "Browser-based security" },
              { icon: Smartphone, title: "Mobile Security", desc: "Cross-platform coverage" }
            ].map((feature, index) => (
              <Card key={index} className="text-center hover-scale">
                <CardContent className="p-6">
                  <div className="p-3 rounded-full bg-primary/10 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Demo;