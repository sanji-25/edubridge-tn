import { Link } from 'react-router-dom';
import { Search, Building2, MapPin, Languages, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

const features = [
  {
    icon: MapPin,
    title: 'District-wise Discovery',
    description: 'Find foundations in your district easily',
  },
  {
    icon: Languages,
    title: 'Tamil + English',
    description: 'Platform supports both languages',
  },
  {
    icon: AlertCircle,
    title: 'Awareness Platform',
    description: 'Information only, not an application portal',
  },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container-page relative">
          <div className="flex flex-col items-center text-center py-12 md:py-20">
            {/* Tamil Tagline */}
            <p className="text-primary font-medium mb-3 animate-fade-in">
              கற்றல் அறக்கட்டளைகள் | Learning Foundations
            </p>
            
            {/* Main Heading */}
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 animate-slide-up text-balance max-w-3xl">
              Tamil Nadu Learning Foundations
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl animate-slide-up text-balance" style={{ animationDelay: '0.1s' }}>
              Discover NGOs, trusts, and foundations that provide scholarships, coaching, hostels, and mentoring for government school students.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Button asChild variant="hero" size="xl">
                <Link to="/foundations">
                  <Search className="h-5 w-5" />
                  Find Foundations
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/register">
                  <Building2 className="h-5 w-5" />
                  Register Your Foundation
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-secondary/30 border-y border-border">
        <div className="container-page">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="flex flex-col items-center text-center p-6 animate-slide-up"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div className="p-3 bg-primary/10 rounded-xl mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is This For Section */}
      <section className="container-page">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-header">Who is this platform for?</h2>
          <p className="section-subheader">
            இந்த தளம் யாருக்கு?
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            {[
              { emoji: '👨‍🎓', label: 'Students', sublabel: 'மாணவர்கள்' },
              { emoji: '👨‍👩‍👧', label: 'Parents', sublabel: 'பெற்றோர்கள்' },
              { emoji: '🏫', label: 'Schools', sublabel: 'பள்ளிகள்' },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-hover transition-shadow"
              >
                <span className="text-4xl mb-3 block">{item.emoji}</span>
                <p className="font-semibold text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-primary/5 py-12 md:py-16">
        <div className="container-page">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-header">How to use this platform</h2>
            <p className="section-subheader">இந்த தளத்தை எவ்வாறு பயன்படுத்துவது</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {[
                { step: '1', title: 'Search', desc: 'Browse foundations by district, class, or support type' },
                { step: '2', title: 'Learn', desc: 'Read about eligibility, documents, and deadlines' },
                { step: '3', title: 'Contact', desc: 'Reach out to foundations directly for applications' },
              ].map((item, index) => (
                <div key={item.step} className="relative">
                  <div className="bg-card rounded-xl p-6 border border-border h-full">
                    <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
