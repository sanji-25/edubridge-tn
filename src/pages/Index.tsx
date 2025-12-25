import { Link } from 'react-router-dom';
import { Search, Building2, MapPin, Languages, AlertCircle, Sparkles } from 'lucide-react';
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
      {/* Hero Section with Gradient Mesh Background */}
      <section className="relative overflow-hidden gradient-mesh min-h-[70vh] flex items-center">
        {/* Decorative gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/15 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
        <div className="absolute top-40 right-1/4 w-64 h-64 bg-info/10 rounded-full blur-3xl animate-float" />
        
        <div className="container-page relative z-10">
          <div className="flex flex-col items-center text-center py-12 md:py-20">
            {/* Floating badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-fade-in">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-foreground">கற்றல் அறக்கட்டளைகள் | Learning Foundations</span>
            </div>
            
            {/* Main Heading with Gradient */}
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-slide-up text-balance max-w-3xl">
              <span className="gradient-text">Tamil Nadu</span>
              <br />
              <span className="text-foreground">Learning Foundations</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl animate-slide-up text-balance" style={{ animationDelay: '0.1s' }}>
              Discover NGOs, trusts, and foundations that provide scholarships, coaching, hostels, and mentoring for government school students.
            </p>

            {/* CTA Buttons with Glow */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Button asChild variant="hero" size="xl" className="gradient-hero glow-primary border-0">
                <Link to="/foundations">
                  <Search className="h-5 w-5" />
                  Find Foundations
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="glass hover:bg-card/90">
                <Link to="/register">
                  <Building2 className="h-5 w-5" />
                  Register Your Foundation
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Features Section with Gradient Cards */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="container-page relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group relative animate-slide-up"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                {/* Gradient border effect */}
                <div className="absolute -inset-0.5 gradient-hero rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
                <div className="relative flex flex-col items-center text-center p-8 bg-card rounded-2xl border border-border hover:border-transparent transition-colors">
                  <div className="p-4 gradient-hero rounded-xl mb-4 glow-primary">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is This For Section */}
      <section className="container-page">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-header">
            <span className="gradient-text">Who is this platform for?</span>
          </h2>
          <p className="section-subheader">
            இந்த தளம் யாருக்கு?
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            {[
              { emoji: '👨‍🎓', label: 'Students', sublabel: 'மாணவர்கள்', gradient: 'from-primary/20 to-info/20' },
              { emoji: '👨‍👩‍👧', label: 'Parents', sublabel: 'பெற்றோர்கள்', gradient: 'from-accent/20 to-primary/20' },
              { emoji: '🏫', label: 'Schools', sublabel: 'பள்ளிகள்', gradient: 'from-info/20 to-accent/20' },
            ].map((item, index) => (
              <div
                key={item.label}
                className={`relative group rounded-2xl p-6 bg-gradient-to-br ${item.gradient} border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-hover animate-slide-up`}
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <span className="text-5xl mb-4 block animate-float" style={{ animationDelay: `${0.5 * index}s` }}>{item.emoji}</span>
                <p className="font-semibold text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works with Gradient Steps */}
      <section className="relative py-16 my-12 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 gradient-hero opacity-[0.07]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        
        <div className="container-page relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-header">
              <span className="gradient-text">How to use this platform</span>
            </h2>
            <p className="section-subheader">இந்த தளத்தை எவ்வாறு பயன்படுத்துவது</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {[
                { step: '1', title: 'Search', desc: 'Browse foundations by district, class, or support type' },
                { step: '2', title: 'Learn', desc: 'Read about eligibility, documents, and deadlines' },
                { step: '3', title: 'Contact', desc: 'Reach out to foundations directly for applications' },
              ].map((item, index) => (
                <div key={item.step} className="relative animate-slide-up" style={{ animationDelay: `${0.1 * (index + 1)}s` }}>
                  {/* Connecting line for desktop */}
                  {index < 2 && (
                    <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-primary/10" />
                  )}
                  
                  <div className="glass-strong rounded-2xl p-6 h-full hover:shadow-hover transition-shadow">
                    {/* Gradient step number */}
                    <div className="w-12 h-12 gradient-hero text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto glow-primary">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Button asChild size="lg" className="gradient-hero glow-primary border-0">
                <Link to="/foundations">
                  <Search className="h-5 w-5" />
                  Start Exploring Foundations
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
