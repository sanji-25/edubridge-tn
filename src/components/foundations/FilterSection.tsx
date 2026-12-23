import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { districts, supportTypes, classOptions } from '@/data/foundations';
import type { SupportType } from '@/data/foundations';

interface FilterSectionProps {
  selectedDistrict: string;
  selectedClass: string;
  selectedSupport: SupportType | 'all';
  onDistrictChange: (value: string) => void;
  onClassChange: (value: string) => void;
  onSupportChange: (value: SupportType | 'all') => void;
}

export function FilterSection({
  selectedDistrict,
  selectedClass,
  selectedSupport,
  onDistrictChange,
  onClassChange,
  onSupportChange,
}: FilterSectionProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-4 md:p-6 shadow-card">
      <h2 className="font-semibold text-foreground mb-4">Filter Foundations</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* District Filter */}
        <div className="space-y-2">
          <label htmlFor="district-filter" className="text-sm font-medium text-muted-foreground">District</label>
          <Select value={selectedDistrict} onValueChange={onDistrictChange}>
            <SelectTrigger id="district-filter" className="bg-background">
              <SelectValue placeholder="All Districts" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="all">All Districts</SelectItem>
              {districts.map((district) => (
                <SelectItem key={district} value={district}>
                  {district}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Class Filter */}
        <div className="space-y-2">
          <label htmlFor="class-filter" className="text-sm font-medium text-muted-foreground">Class</label>
          <Select value={selectedClass} onValueChange={onClassChange}>
            <SelectTrigger id="class-filter" className="bg-background">
              <SelectValue placeholder="All Classes" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="all">All Classes</SelectItem>
              {classOptions.map((cls) => (
                <SelectItem key={cls} value={cls.toString()}>
                  Class {cls}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Support Type Filter */}
        <div className="space-y-2">
          <label htmlFor="support-filter" className="text-sm font-medium text-muted-foreground">Support Type</label>
          <Select
            value={selectedSupport}
            onValueChange={(value) => {
              if (value === 'all' || supportTypes.includes(value as SupportType)) {
                onSupportChange(value as SupportType | 'all');
              }
            }}
          >
            <SelectTrigger id="support-filter" className="bg-background">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="all">All Types</SelectItem>
              {supportTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
