import { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { FilterSection } from '@/components/foundations/FilterSection';
import { FoundationCard } from '@/components/foundations/FoundationCard';
import { foundations } from '@/data/foundations';
import { Search } from 'lucide-react';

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
      <div className="container-page">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="section-header">Find Foundations</h1>
          <p className="section-subheader">
            கல்வி அறக்கட்டளைகளைக் கண்டறியுங்கள்
          </p>
        </div>

        {/* Filters */}
        <FilterSection
          selectedDistrict={selectedDistrict}
          selectedClass={selectedClass}
          selectedSupport={selectedSupport}
          onDistrictChange={setSelectedDistrict}
          onClassChange={setSelectedClass}
          onSupportChange={setSelectedSupport}
        />

        {/* Results Count */}
        <div className="flex items-center justify-between mt-8 mb-4">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredFoundations.length}</span> foundations
          </p>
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
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">No foundations found</h3>
            <p className="text-muted-foreground">
              Try adjusting your filters to see more results.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
