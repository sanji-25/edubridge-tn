import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/foundations', label: 'Find Foundations' },
  { href: '/register', label: 'Register' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 glass-strong">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/60 rounded-xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity" />
              <div className="relative p-2.5 gradient-hero rounded-xl group-hover:scale-105 transition-transform duration-300">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display font-bold text-lg gradient-text leading-tight">
                TN Learning Foundations
              </h1>
              <p className="text-xs text-muted-foreground font-medium">கற்றல் அறக்கட்டளைகள்</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300",
                  location.pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {location.pathname === link.href && (
                  <span className="absolute inset-0 bg-primary/10 rounded-xl" />
                )}
                <span className="relative">{link.label}</span>
              </Link>
            ))}
            <Button variant="hero" size="sm" className="ml-2 gap-2" asChild>
              <Link to="/foundations">
                <Sparkles className="h-3.5 w-3.5" />
                Explore
              </Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 animate-slide-up",
                    location.pathname === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {link.label}
                </Link>
              ))}
              <Button variant="hero" className="mt-2 gap-2" asChild>
                <Link to="/foundations" onClick={() => setIsMenuOpen(false)}>
                  <Sparkles className="h-4 w-4" />
                  Explore Foundations
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
