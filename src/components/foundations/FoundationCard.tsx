import { Link } from 'react-router-dom';
import { MapPin, ChevronRight, Bookmark } from 'lucide-react';
import type { Foundation } from '@/data/foundations';
import { SupportBadge } from './SupportBadge';

interface FoundationCardProps {
  foundation: Foundation;
  isSaved?: boolean;
}

export function FoundationCard({ foundation, isSaved = false }: FoundationCardProps) {
  return (
    <Link to={`/foundations/${foundation.id}`} className="block group">
      <article className="relative glass-strong rounded-2xl p-6 border border-white/10 transition-all duration-500 ease-out-expo overflow-hidden hover-lift">
        {/* Gradient hover effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Animated border glow on hover */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
             style={{ boxShadow: 'inset 0 0 0 1px hsl(var(--primary) / 0.3)' }} />
        
        <div className="relative flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {foundation.name}
            </h3>
            <div className="flex items-center gap-1.5 shrink-0">
              {isSaved && (
                <div className="p-2 rounded-xl bg-accent/10 text-accent" title="Saved">
                  <Bookmark className="h-4 w-4 fill-current" />
                </div>
              )}
              <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 ease-out-back">
                <ChevronRight className="h-4 w-4 text-primary group-hover:text-primary-foreground group-hover:translate-x-0.5 transition-all duration-300" />
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="p-1.5 rounded-lg bg-secondary/80">
              <MapPin className="h-3.5 w-3.5" />
            </div>
            <span className="font-medium">{foundation.district}</span>
          </div>

          {/* Support Types */}
          <div className="flex flex-wrap gap-2">
            {foundation.supportTypes.map((type, index) => (
              <div 
                key={type} 
                className="transition-transform duration-300 ease-out-back"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <SupportBadge type={type} />
              </div>
            ))}
          </div>

          {/* Classes */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/10">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Classes</span>
            <div className="flex flex-wrap gap-1.5">
              {foundation.classesSupported.map((cls, index) => (
                <span 
                  key={cls} 
                  className="px-2.5 py-1 text-xs font-bold rounded-lg bg-gradient-to-br from-primary/15 to-primary/5 text-primary border border-primary/20 transition-all duration-300 group-hover:scale-105"
                  style={{ transitionDelay: `${index * 30}ms` }}
                >
                  {cls}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
