import { Link } from 'react-router-dom';
import { MapPin, ChevronRight } from 'lucide-react';
import type { Foundation } from '@/data/foundations';
import { SupportBadge } from './SupportBadge';

interface FoundationCardProps {
  foundation: Foundation;
}

export function FoundationCard({ foundation }: FoundationCardProps) {
  return (
    <Link to={`/foundations/${foundation.id}`} className="block">
      <article className="card-foundation group">
        <div className="flex flex-col gap-3">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {foundation.name}
            </h3>
            <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{foundation.district}</span>
          </div>

          {/* Support Types */}
          <div className="flex flex-wrap gap-1.5">
            {foundation.supportTypes.map((type) => (
              <SupportBadge key={type} type={type} />
            ))}
          </div>

          {/* Classes */}
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Classes:</span>{' '}
            {foundation.classesSupported.join(', ')}
          </p>
        </div>
      </article>
    </Link>
  );
}
