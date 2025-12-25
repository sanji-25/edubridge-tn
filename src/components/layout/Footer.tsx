import { Heart, AlertCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-4 text-center">
          {/* Important Notice */}
          <div className="flex items-start gap-2 bg-accent/10 border border-accent/30 rounded-lg p-4 max-w-2xl">
            <AlertCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
            <p className="text-sm text-foreground">
              <strong>Important:</strong> This platform is for information and awareness only. 
              We do not process scholarship applications. Please contact foundations directly.
            </p>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-destructive fill-destructive" />
            <span>for Tamil Nadu students</span>
          </div>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Tamil Nadu Learning Foundations | தமிழ்நாடு கற்றல் அறக்கட்டளைகள்
          </p>
        </div>
      </div>
    </footer>
  );
}
