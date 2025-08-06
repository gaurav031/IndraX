import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LoginForm } from "./auth/LoginForm";
import { SignupForm } from "./auth/SignupForm";
import { Shield, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface NavbarProps {
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

export const Navbar = ({ isAuthenticated = false, onLogout }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Demo", path: "/demo" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">IndraX</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-muted-foreground hover:text-primary transition-colors story-link ${
                  location.pathname === item.path ? "text-primary" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <Button variant="outline" onClick={onLogout}>
                Logout
              </Button>
            ) : (
              <>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" onClick={() => setAuthMode("login")}>
                      Login
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>
                        {authMode === "login" ? "Welcome Back" : "Create Account"}
                      </DialogTitle>
                    </DialogHeader>
                    {authMode === "login" ? (
                      <LoginForm onSwitchToSignup={() => setAuthMode("signup")} />
                    ) : (
                      <SignupForm onSwitchToLogin={() => setAuthMode("login")} />
                    )}
                  </DialogContent>
                </Dialog>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button onClick={() => setAuthMode("signup")}>
                      Sign Up
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>
                        {authMode === "login" ? "Welcome Back" : "Create Account"}
                      </DialogTitle>
                    </DialogHeader>
                    {authMode === "login" ? (
                      <LoginForm onSwitchToSignup={() => setAuthMode("signup")} />
                    ) : (
                      <SignupForm onSwitchToLogin={() => setAuthMode("login")} />
                    )}
                  </DialogContent>
                </Dialog>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-muted-foreground hover:text-primary transition-colors ${
                    location.pathname === item.path ? "text-primary" : ""
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              {!isAuthenticated && (
                <div className="flex flex-col space-y-2 pt-4 border-t border-border">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" onClick={() => setAuthMode("login")}>
                        Login
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>
                          {authMode === "login" ? "Welcome Back" : "Create Account"}
                        </DialogTitle>
                      </DialogHeader>
                      {authMode === "login" ? (
                        <LoginForm onSwitchToSignup={() => setAuthMode("signup")} />
                      ) : (
                        <SignupForm onSwitchToLogin={() => setAuthMode("login")} />
                      )}
                    </DialogContent>
                  </Dialog>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button onClick={() => setAuthMode("signup")}>
                        Sign Up
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>
                          {authMode === "login" ? "Welcome Back" : "Create Account"}
                        </DialogTitle>
                      </DialogHeader>
                      {authMode === "login" ? (
                        <LoginForm onSwitchToSignup={() => setAuthMode("signup")} />
                      ) : (
                        <SignupForm onSwitchToLogin={() => setAuthMode("login")} />
                      )}
                    </DialogContent>
                  </Dialog>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};