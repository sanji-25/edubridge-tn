import { Link } from 'react-router-dom';
import { Search, Building2, MapPin, Languages, AlertCircle, Sparkles, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { RobotCompanion } from '@/components/ui/RobotCompanion';
import { foundations } from '@/data/foundations';

const features = [
  {
    icon: MapPin,
    title: 'District-wise Discovery',
    description: 'Find foundations in your district easily',
    gradient: 'from-primary to-info',
  },
  {
    icon: Languages,
    title: 'Tamil + English',
    description: 'Platform supports both languages',
    gradient: 'from-accent to-primary',
  },
  {
    icon: AlertCircle,
    title: 'Awareness Platform',
    description: 'Information only, not an application portal',
    gradient: 'from-info to-accent',
  },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section with Modern Design */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center">
        {/* Animated gradient background */}
        <div className="absolute inset-0 gradient-mesh" />
        
        {/* Floating orbs */}
        <div className="absolute top-20 left-[10%] w-80 h-80 bg-primary/20 rounded-full blur-[100px] animate-pulse-soft" />
        <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-accent/15 rounded-full blur-[120px] animate-pulse-soft" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-info/10 rounded-full blur-[80px] animate-float" />
        
        {/* Decorative elements */}
        <div className="absolute top-32 left-[15%] hidden lg:block">
          <div className="w-3 h-3 rounded-full bg-primary animate-bounce-gentle" />
        </div>
        <div className="absolute top-48 right-[20%] hidden lg:block">
          <div className="w-2 h-2 rounded-full bg-accent animate-bounce-gentle" style={{ animationDelay: '0.5s' }} />
        </div>
        <div className="absolute bottom-40 left-[25%] hidden lg:block">
          <Star className="w-4 h-4 text-accent/40 animate-spin-slow" />
        </div>
        
        <div className="container-page relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 py-12 md:py-16">
            {/* Text Content */}
            <div className="flex-1 text-center lg:text-left">
              {/* Floating badge with animation */}
              <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-strong mb-8 animate-fade-in hover-lift cursor-default">
                <div className="relative">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <div className="absolute inset-0 bg-accent/50 blur-md" />
                </div>
                <span className="text-sm font-semibold text-foreground">கற்றல் அறக்கட்டளைகள் | Learning Foundations</span>
              </div>
              
              {/* Main Heading with Enhanced Gradient */}
              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 animate-slide-up text-balance leading-[1.1]">
                <span className="gradient-text animate-gradient">Tamil Nadu</span>
                <br />
                <span className="text-foreground">Learning Foundations</span>
              </h1>
              
              {/* Subtitle with better typography */}
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl animate-slide-up text-balance font-medium leading-relaxed" style={{ animationDelay: '0.1s' }}>
                Discover NGOs, trusts, and foundations that provide{' '}
                <span className="text-primary font-semibold">scholarships</span>,{' '}
                <span className="text-primary font-semibold">coaching</span>,{' '}
                <span className="text-primary font-semibold">hostels</span>, and{' '}
                <span className="text-primary font-semibold">mentoring</span> for government school students.
              </p>

              {/* CTA Buttons with Modern Styling */}
              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up justify-center lg:justify-start" style={{ animationDelay: '0.2s' }}>
                <Button asChild size="xl" className="group gradient-hero glow-primary border-0 text-primary-foreground font-semibold btn-modern">
                  <Link to="/foundations" className="gap-3">
                    <Search className="h-5 w-5" />
                    Find Foundations
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="xl" className="glass-strong hover:bg-card/90 font-semibold group">
                  <Link to="/register" className="gap-3">
                    <Building2 className="h-5 w-5" />
                    Register Your Foundation
                  </Link>
                </Button>
              </div>
            </div>

            {/* Robot Companion in Hero */}
            <div className="flex-1 flex justify-center items-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <RobotCompanion />
            </div>
          </div>

          {/* Stats or social proof */}
          <div className="flex flex-wrap justify-center gap-8 pb-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {[
              { value: String(new Set(foundations.map((f) => f.district)).size), label: 'Districts & Cities' },
              { value: String(foundations.length), label: 'Foundations Listed' },
              { value: 'Free', label: 'Always Free' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-display font-bold gradient-text">{stat.value}</p>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Features Section with Enhanced Cards */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />
        <div className="container-page relative">
          <div className="text-center mb-12">
            <h2 className="section-header">
              <span className="gradient-text">Why Choose Us</span>
            </h2>
            <p className="text-muted-foreground text-lg">எங்களை ஏன் தேர்வு செய்ய வேண்டும்</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group relative animate-slide-up"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div className="relative glass-strong rounded-3xl p-8 h-full hover-lift transition-all duration-500 overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  <div className="relative">
                    <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is This For Section */}
      <section className="container-page py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-header">
            <span className="gradient-text">Who is this platform for?</span>
          </h2>
          <p className="section-subheader">இந்த தளம் யாருக்கு?</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            {[
              { emoji: '👨‍🎓', label: 'Students', sublabel: 'மாணவர்கள்', gradient: 'from-primary/10 via-primary/5 to-info/10' },
              { emoji: '👨‍👩‍👧', label: 'Parents', sublabel: 'பெற்றோர்கள்', gradient: 'from-accent/10 via-accent/5 to-primary/10' },
              { emoji: '🏫', label: 'Schools', sublabel: 'பள்ளிகள்', gradient: 'from-info/10 via-info/5 to-accent/10' },
            ].map((item, index) => (
              <div
                key={item.label}
                className="group animate-slide-up"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div className={`relative glass-strong rounded-3xl p-8 bg-gradient-to-br ${item.gradient} hover-lift transition-all duration-500`}>
                  <span className="text-6xl mb-6 block transform group-hover:scale-110 transition-transform duration-300">{item.emoji}</span>
                  <p className="font-display text-xl font-bold text-foreground">{item.label}</p>
                  <p className="text-muted-foreground font-medium">{item.sublabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works with Modern Steps */}
      <section className="relative py-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 gradient-hero opacity-[0.04]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        
        <div className="container-page relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="section-header">
              <span className="gradient-text">How to use this platform</span>
            </h2>
            <p className="section-subheader">இந்த தளத்தை எவ்வாறு பயன்படுத்துவது</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {[
                { step: '1', title: 'Search', desc: 'Browse foundations by district, class, or support type', icon: Search },
                { step: '2', title: 'Learn', desc: 'Read about eligibility, documents, and deadlines', icon: Building2 },
                { step: '3', title: 'Contact', desc: 'Reach out to foundations directly for applications', icon: MapPin },
              ].map((item, index) => (
                <div key={item.step} className="relative animate-slide-up" style={{ animationDelay: `${0.1 * (index + 1)}s` }}>
                  {/* Connecting line for desktop */}
                  {index < 2 && (
                    <div className="hidden md:block absolute top-14 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/40 to-transparent" />
                  )}
                  
                  <div className="glass-strong rounded-3xl p-8 h-full hover-lift transition-all duration-500">
                    {/* Step number with gradient */}
                    <div className="relative w-14 h-14 gradient-hero rounded-2xl flex items-center justify-center font-display font-bold text-xl text-primary-foreground mb-6 mx-auto">
                      <span className="relative z-10">{item.step}</span>
                      <div className="absolute inset-0 gradient-hero rounded-2xl blur-xl opacity-50" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-16 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Button asChild size="xl" className="group gradient-hero glow-primary border-0 text-primary-foreground font-semibold btn-modern">
                <Link to="/foundations" className="gap-3">
                  <Search className="h-5 w-5" />
                  Start Exploring Foundations
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
