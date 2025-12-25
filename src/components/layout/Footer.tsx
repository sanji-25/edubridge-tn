import { Heart, AlertCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-background to-secondary/30 border-t border-border/50 mt-auto overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/4 w-96 h-32 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-1/4 w-64 h-32 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 py-12 relative">
        <div className="flex flex-col items-center gap-8 text-center">
          {/* Important Notice with Modern Styling */}
          <div className="glass-strong rounded-2xl p-6 max-w-2xl w-full">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-xl bg-accent/10 shrink-0">
                <AlertCircle className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <p className="font-display font-semibold text-foreground mb-1">Important Notice</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  This platform is for information and awareness only. 
                  We do not process scholarship applications. Please contact foundations directly.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors font-medium">Home</Link>
            <Link to="/foundations" className="text-muted-foreground hover:text-primary transition-colors font-medium">Find Foundations</Link>
            <Link to="/register" className="text-muted-foreground hover:text-primary transition-colors font-medium">Register</Link>
            <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors font-medium">About</Link>
          </div>

          {/* Made by */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Made by</span>
            <Heart className="h-4 w-4 text-accent fill-accent animate-pulse-soft" />
            <span className="font-medium text-foreground/80">Sanjay Kumar, Jeyaguru & Karthi</span>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary/50" />
            <p>© {new Date().getFullYear()} Tamil Nadu Learning Foundations | தமிழ்நாடு கற்றல் அறக்கட்டளைகள்</p>
            <Sparkles className="h-3 w-3 text-primary/50" />
          </div>
        </div>
      </div>
    </footer>
  );
}
