import { useState, useMemo, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { FilterSection } from '@/components/foundations/FilterSection';
import { FoundationCard } from '@/components/foundations/FoundationCard';
import { foundations, type SupportType } from '@/data/foundations';
import { getSavedFoundationIds } from '@/lib/savedFoundations';
import { Button } from '@/components/ui/button';
import { Bookmark, RotateCcw, Search, Sparkles } from 'lucide-react';

export default function FoundationsList() {
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedSupport, setSelectedSupport] = useState<SupportType | 'all'>('all');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    setSavedIds(getSavedFoundationIds());
  }, []);

  const hasActiveFilters =
    selectedDistrict !== 'all' ||
    selectedClass !== 'all' ||
    selectedSupport !== 'all' ||
    showSavedOnly;

  const resetFilters = () => {
    setSelectedDistrict('all');
    setSelectedClass('all');
    setSelectedSupport('all');
    setShowSavedOnly(false);
  };

  const filteredFoundations = useMemo(() => {
    return foundations.filter((foundation) => {
      const matchesDistrict = selectedDistrict === 'all' || foundation.district === selectedDistrict;
      const matchesClass = selectedClass === 'all' || foundation.classesSupported.includes(parseInt(selectedClass, 10));
      const matchesSupport = selectedSupport === 'all' || foundation.supportTypes.includes(selectedSupport);
      const matchesSaved = !showSavedOnly || savedIds.includes(foundation.id);

      return matchesDistrict && matchesClass && matchesSupport && matchesSaved;
    });
  }, [selectedDistrict, selectedClass, selectedSupport, showSavedOnly, savedIds]);

  return (
    <Layout>
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-soft" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[100px] animate-pulse-soft" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-info/10 rounded-full blur-[80px] animate-float" />
      </div>

      <div className="container-page relative">
        {/* Page Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-strong mb-6 animate-pop-in">
            <div className="relative">
              <Sparkles className="h-4 w-4 text-accent" />
              <div className="absolute inset-0 bg-accent/40 blur-md animate-pulse-soft" />
            </div>
            <span className="text-sm font-semibold text-foreground">Discover Learning Opportunities</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-slide-up">
            <span className="gradient-text animate-gradient">Find Foundations</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-medium animate-slide-up" style={{ animationDelay: '0.1s' }}>
            கல்வி அறக்கட்டளைகளைக் கண்டறியுங்கள்
          </p>
        </div>

        {/* Filters with glass effect */}
        <div className="glass-strong rounded-3xl p-1 mb-10 animate-slide-up border border-white/10" style={{ animationDelay: '0.15s' }}>
          <FilterSection
            selectedDistrict={selectedDistrict}
            selectedClass={selectedClass}
            selectedSupport={selectedSupport}
            onDistrictChange={setSelectedDistrict}
            onClassChange={setSelectedClass}
            onSupportChange={setSelectedSupport}
          />
        </div>

        {/* Results Count & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-primary animate-glow-pulse" />
            <p className="text-sm text-muted-foreground font-medium">
              Showing <span className="font-bold gradient-text text-base">{filteredFoundations.length}</span>{' '}
              {filteredFoundations.length === 1 ? 'foundation' : 'foundations'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {savedIds.length > 0 && (
              <Button
                variant={showSavedOnly ? 'default' : 'outline'}
                size="sm"
                onClick={() => setShowSavedOnly((prev) => !prev)}
                className="gap-2"
              >
                <Bookmark className={showSavedOnly ? 'h-4 w-4 fill-current' : 'h-4 w-4'} />
                Saved ({savedIds.length})
              </Button>
            )}
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={resetFilters} className="gap-1.5">
                <RotateCcw className="h-3.5 w-3.5" />
                Clear filters
              </Button>
            )}
          </div>
        </div>

        {/* Foundations Grid with Stagger Animation */}
        {filteredFoundations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-container">
            {filteredFoundations.map((foundation) => (
              <FoundationCard
                key={foundation.id}
                foundation={foundation}
                isSaved={savedIds.includes(foundation.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 animate-blur-in">
            <div className="inline-flex items-center justify-center w-24 h-24 glass-strong rounded-3xl mb-6 animate-glow-pulse">
              <Search className="h-12 w-12 text-primary" />
            </div>
            <h3 className="font-display text-2xl font-bold gradient-text mb-3">No foundations found</h3>
            <p className="text-muted-foreground text-lg mb-6">
              Try adjusting your filters to see more results.
            </p>
            {hasActiveFilters && (
              <Button variant="outline" onClick={resetFilters} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset all filters
              </Button>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
