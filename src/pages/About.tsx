import { Layout } from '@/components/layout/Layout';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Search, 
  Building2, 
  Heart,
  AlertCircle,
  CheckCircle2,
  XCircle
} from 'lucide-react';

export default function About() {
  return (
    <Layout>
      <div className="container-page">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="section-header">About This Platform</h1>
            <p className="section-subheader">
              இந்த தளத்தைப் பற்றி
            </p>
          </div>

          {/* Problem Statement */}
          <section className="mb-12">
            <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-card">
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <AlertCircle className="h-6 w-6 text-accent" />
                The Problem We Solve
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Tamil Nadu has hundreds of NGOs, trusts, and foundations working tirelessly 
                  to support government school students. They offer scholarships, free coaching, 
                  hostels, and mentoring programs.
                </p>
                <p>
                  <strong className="text-foreground">But there's a problem:</strong> This 
                  information is scattered. Parents from rural areas don't know which 
                  foundations exist in their district. Students miss opportunities simply 
                  because they didn't know about them.
                </p>
                <p>
                  At the same time, many foundations struggle to reach eligible students 
                  in remote areas. The information gap works both ways.
                </p>
              </div>
            </div>
          </section>

          {/* Solution */}
          <section className="mb-12">
            <div className="bg-primary/5 rounded-xl p-6 md:p-8 border border-primary/20">
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Heart className="h-6 w-6 text-primary" />
                Our Solution
              </h2>
              <p className="text-muted-foreground mb-6">
                <strong className="text-foreground">Tamil Nadu Learning Foundations</strong> is 
                a simple, centralized platform that bridges this information gap. We collect 
                and display information about educational foundations in one place, making 
                it easy for anyone to discover support programs.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-foreground">For Students & Parents</p>
                    <p className="text-sm text-muted-foreground">
                      Discover foundations by district, class, and support type
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-foreground">For Foundations</p>
                    <p className="text-sm text-muted-foreground">
                      Register and reach eligible students across Tamil Nadu
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What We Are / What We Are Not */}
          <section className="mb-12">
            <h2 className="text-xl font-semibold text-foreground mb-6 text-center">
              What This Platform Is (And Isn't)
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* What We Are */}
              <div className="bg-success/5 rounded-xl p-6 border border-success/20">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  What We Are
                </h3>
                <ul className="space-y-3">
                  {[
                    'An information & awareness platform',
                    'A directory of learning foundations',
                    'A bridge between students and NGOs',
                    'Free and accessible to everyone',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-success rounded-full mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* What We Are Not */}
              <div className="bg-destructive/5 rounded-xl p-6 border border-destructive/20">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-destructive" />
                  What We Are NOT
                </h3>
                <ul className="space-y-3">
                  {[
                    'A scholarship application portal',
                    'A college admission system',
                    'A payment or donation platform',
                    'Processing applications on behalf of foundations',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-destructive rounded-full mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center">
            <div className="bg-secondary/50 rounded-xl p-8 border border-border">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground mb-6">
                Whether you're looking for support or want to help students, 
                we're here to connect you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link to="/foundations">
                    <Search className="h-5 w-5" />
                    Find Foundations
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/register">
                    <Building2 className="h-5 w-5" />
                    Register Foundation
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
