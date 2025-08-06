import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, AlertTriangle, CheckCircle, Phone, Video, Clock, Activity } from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.jpg";

const Dashboard = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Real-Time Security Dashboard
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Monitor threats in real-time with our intuitive dashboard. Get instant alerts 
            and detailed analysis of potential security risks.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Dashboard Preview */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
            <div className="relative bg-card rounded-2xl p-6 border border-border/50 shadow-card">
              <img 
                src={dashboardPreview} 
                alt="IndraX Dashboard Preview"
                className="w-full rounded-lg"
              />
              <div className="absolute top-8 left-8 flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                <span className="text-sm font-medium text-foreground">Live Monitoring</span>
              </div>
            </div>
          </div>
          
          {/* Dashboard Features */}
          <div className="space-y-6">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader className="flex flex-row items-center space-y-0 pb-3">
                <Shield className="w-6 h-6 text-success mr-3" />
                <div>
                  <CardTitle className="text-lg">Threat Detection Status</CardTitle>
                  <CardDescription>Real-time monitoring of all active calls</CardDescription>
                </div>
                <Badge variant="secondary" className="ml-auto">Active</Badge>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-success">Secure</span>
                  <CheckCircle className="w-8 h-8 text-success" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader className="flex flex-row items-center space-y-0 pb-3">
                <Video className="w-6 h-6 text-primary mr-3" />
                <div>
                  <CardTitle className="text-lg">Video Analysis</CardTitle>
                  <CardDescription>AI-powered deepfake detection</CardDescription>
                </div>
                <Badge variant="secondary" className="ml-auto">99.7% Accuracy</Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Facial Recognition</span>
                    <span className="text-success">Verified</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Expression Analysis</span>
                    <span className="text-success">Natural</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Lip Sync Detection</span>
                    <span className="text-success">Authentic</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader className="flex flex-row items-center space-y-0 pb-3">
                <Phone className="w-6 h-6 text-accent mr-3" />
                <div>
                  <CardTitle className="text-lg">Caller Verification</CardTitle>
                  <CardDescription>Government database cross-reference</CardDescription>
                </div>
                <Badge variant="secondary" className="ml-auto">Verified</Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Department</span>
                    <span className="text-foreground">Verified Source</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Phone Number</span>
                    <span className="text-success">Official</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Authentication</span>
                    <span className="text-success">Passed</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Button variant="hero" className="w-full">
              Access Full Dashboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;