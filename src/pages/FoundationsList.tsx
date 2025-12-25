import { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { FilterSection } from '@/components/foundations/FilterSection';
import { FoundationCard } from '@/components/foundations/FoundationCard';
import { foundations } from '@/data/foundations';
import { Search, Sparkles } from 'lucide-react';

export default function FoundationsList() {
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedSupport, setSelectedSupport] = useState('all');

  const filteredFoundations = useMemo(() => {
    return foundations.filter((foundation) => {
      const matchesDistrict = selectedDistrict === 'all' || foundation.district === selectedDistrict;
      const matchesClass = selectedClass === 'all' || foundation.classesSupported.includes(parseInt(selectedClass));
      const matchesSupport = selectedSupport === 'all' || foundation.supportTypes.includes(selectedSupport as any);
      
      return matchesDistrict && matchesClass && matchesSupport;
    });
  }, [selectedDistrict, selectedClass, selectedSupport]);

  return (
    <Layout>
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-float" />
      </div>

      <div className="container-page relative">
        {/* Page Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-4">
            <Sparkles className="h-4 w-4 text-primary animate-pulse-soft" />
            <span className="text-sm font-medium text-primary">Discover Learning Opportunities</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Find Foundations</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            கல்வி அறக்கட்டளைகளைக் கண்டறியுங்கள்
          </p>
        </div>

        {/* Filters with glass effect */}
        <div className="glass-strong rounded-2xl p-1 mb-8 animate-slide-up border border-white/10">
          <FilterSection
            selectedDistrict={selectedDistrict}
            selectedClass={selectedClass}
            selectedSupport={selectedSupport}
            onDistrictChange={setSelectedDistrict}
            onClassChange={setSelectedClass}
            onSupportChange={setSelectedSupport}
          />
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mt-8 mb-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse-soft" />
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold gradient-text">{filteredFoundations.length}</span> foundations
            </p>
          </div>
        </div>

        {/* Foundations Grid */}
        {filteredFoundations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFoundations.map((foundation, index) => (
              <div
                key={foundation.id}
                className="animate-slide-up"
                style={{ animationDelay: `${0.05 * index}s` }}
              >
                <FoundationCard foundation={foundation} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 glass-strong rounded-full mb-4 glow-primary">
              <Search className="h-10 w-10 text-primary" />
            </div>
            <h3 className="font-semibold text-xl gradient-text mb-2">No foundations found</h3>
            <p className="text-muted-foreground">
              Try adjusting your filters to see more results.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
