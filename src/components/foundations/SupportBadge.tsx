import { BookOpen, Home, GraduationCap, Users } from 'lucide-react';
import type { SupportType } from '@/data/foundations';
import { cn } from '@/lib/utils';

const supportConfig: Record<SupportType, { icon: React.ElementType; className: string }> = {
  Scholarship: { 
    icon: GraduationCap, 
    className: 'bg-success/15 text-success border-success/30' 
  },
  Coaching: { 
    icon: BookOpen, 
    className: 'bg-info/15 text-info border-info/30' 
  },
  Hostel: { 
    icon: Home, 
    className: 'bg-accent/15 text-accent border-accent/30' 
  },
  Mentoring: { 
    icon: Users, 
    className: 'bg-primary/15 text-primary border-primary/30' 
  },
};

interface SupportBadgeProps {
  type: SupportType;
  className?: string;
}

export function SupportBadge({ type, className }: SupportBadgeProps) {
  const config = supportConfig[type];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "badge-support border",
        config.className,
        className
      )}
    >
      <Icon className="h-3 w-3 mr-1" />
      {type}
    </span>
  );
}
