import { Link } from 'react-router-dom';
import { MapPin, ChevronRight } from 'lucide-react';
import type { Foundation } from '@/data/foundations';
import { SupportBadge } from './SupportBadge';

interface FoundationCardProps {
  foundation: Foundation;
}

export function FoundationCard({ foundation }: FoundationCardProps) {
  return (
    <Link to={`/foundations/${foundation.id}`} className="block group">
      <article className="relative glass-strong rounded-xl p-5 border border-white/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 overflow-hidden">
        {/* Gradient hover effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative flex flex-col gap-3">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {foundation.name}
            </h3>
            <div className="p-1.5 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <ChevronRight className="h-4 w-4 text-primary group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <div className="p-1 rounded-full bg-secondary/50">
              <MapPin className="h-3 w-3" />
            </div>
            <span>{foundation.district}</span>
          </div>

          {/* Support Types */}
          <div className="flex flex-wrap gap-1.5">
            {foundation.supportTypes.map((type) => (
              <SupportBadge key={type} type={type} />
            ))}
          </div>

          {/* Classes */}
          <div className="flex items-center gap-2 pt-2 border-t border-white/10">
            <span className="text-xs font-medium text-muted-foreground">Classes:</span>
            <div className="flex gap-1">
              {foundation.classesSupported.map((cls) => (
                <span key={cls} className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary">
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
