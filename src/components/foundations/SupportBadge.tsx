import { BookOpen, Home, GraduationCap, Users } from 'lucide-react';
import type { SupportType } from '@/data/foundations';
import { cn } from '@/lib/utils';

const supportConfig: Record<SupportType, { icon: React.ElementType; className: string; gradient: string }> = {
  Scholarship: { 
    icon: GraduationCap, 
    className: 'bg-success/10 text-success border-success/20 hover:bg-success/20',
    gradient: 'from-success/20 to-success/5'
  },
  Coaching: { 
    icon: BookOpen, 
    className: 'bg-info/10 text-info border-info/20 hover:bg-info/20',
    gradient: 'from-info/20 to-info/5'
  },
  Hostel: { 
    icon: Home, 
    className: 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/20',
    gradient: 'from-accent/20 to-accent/5'
  },
  Mentoring: { 
    icon: Users, 
    className: 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20',
    gradient: 'from-primary/20 to-primary/5'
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
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-sm transition-all duration-300 ease-out-expo hover:scale-105 hover:-translate-y-0.5",
        `bg-gradient-to-r ${config.gradient}`,
        config.className,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
      {type}
    </span>
  );
}
