import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Menu, X, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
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

  const isActiveLink = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 glass-strong animate-slide-down">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between min-h-[4.5rem] py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/60 rounded-xl blur-lg opacity-50 group-hover:opacity-80 transition-all duration-500" />
              <div className="relative p-2.5 gradient-hero rounded-xl group-hover:scale-110 transition-transform duration-500 ease-out-back">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="block font-display font-bold text-lg gradient-text leading-tight group-hover:opacity-80 transition-opacity duration-300">
                TN Learning Foundations
              </span>
              <p className="text-xs text-muted-foreground font-medium">கற்றல் அறக்கட்டளைகள்</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ease-out-expo",
                  isActiveLink(link.href)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {isActiveLink(link.href) && (
                  <span className="absolute inset-0 bg-primary/10 rounded-xl animate-scale-in" />
                )}
                <span className="relative">{link.label}</span>
              </Link>
            ))}
            <Button variant="hero" size="sm" className="ml-3 gap-2 animate-pop-in" asChild>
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
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="relative">
              {isMenuOpen ? (
                <X className="h-5 w-5 animate-pop-in" />
              ) : (
                <Menu className="h-5 w-5 animate-pop-in" />
              )}
            </div>
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-6 border-t border-border/50 animate-slide-up">
            <div className="flex flex-col gap-2 stagger-container">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "px-4 py-4 rounded-xl text-sm font-semibold transition-all duration-300",
                    isActiveLink(link.href)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Button variant="hero" className="mt-3 gap-2" asChild>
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
