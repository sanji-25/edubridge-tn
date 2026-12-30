import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { SupportBadge } from '@/components/foundations/SupportBadge';
import { foundations } from '@/data/foundations';
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  FileText, 
  CheckCircle2,
  BookmarkPlus,
  AlertCircle,
  User,
  Sparkles
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { isFoundationSaved, toggleSavedFoundation } from '@/lib/savedFoundations';

export default function FoundationDetails() {
  const { id } = useParams();
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(false);

  const foundation = foundations.find((f) => f.id === id);

  useEffect(() => {
    setIsSaved(foundation ? isFoundationSaved(foundation.id) : false);
  }, [foundation]);

  if (!foundation) {
    return (
      <Layout>
        <div className="container-page text-center py-16 relative">
          {/* Background Effects */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-destructive/10 rounded-full blur-3xl animate-pulse-soft" />
          </div>
          
          <div className="glass-strong rounded-2xl p-12 max-w-md mx-auto border border-white/10">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
            <h1 className="text-2xl font-bold gradient-text mb-4">Foundation Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The foundation you're looking for doesn't exist.
            </p>
            <Button asChild variant="hero">
              <Link to="/foundations">
                <ArrowLeft className="h-4 w-4" />
                Back to Foundations
              </Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const handleSave = () => {
    const nextSaved = toggleSavedFoundation(foundation.id);
    if (isFoundationSaved(foundation.id) !== nextSaved) {
      toast({
        variant: 'destructive',
        title: 'Could not update saved foundations',
        description: 'Check that your browser allows site storage and try again.',
      });
      return;
    }
    setIsSaved(nextSaved);
    toast({
      title: nextSaved ? 'Saved for later' : 'Removed from saved',
      description: nextSaved
        ? 'You can find this in your Saved list on the Foundations page.'
        : 'Foundation removed from your saved list.',
    });
  };

  return (
    <Layout>
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-float" />
      </div>

      <div className="container-page relative">
        {/* Back Button */}
        <Link
          to="/foundations"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 group animate-fade-in"
        >
          <div className="p-1.5 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          </div>
          Back to Foundations
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="glass-strong rounded-2xl border border-white/10 p-6 animate-slide-up relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              
              <div className="relative">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-primary/20 mb-3">
                      <Sparkles className="h-3 w-3 text-primary animate-pulse-soft" />
                      <span className="text-xs font-medium text-primary">Foundation Details</span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold mb-2">
                      <span className="gradient-text">{foundation.name}</span>
                    </h1>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <div className="p-1 rounded-full bg-secondary/50">
                        <MapPin className="h-3 w-3" />
                      </div>
                      <span>
                        {foundation.location.toLowerCase().includes(foundation.district.toLowerCase())
                          ? foundation.location
                          : `${foundation.location}, ${foundation.district}`}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant={isSaved ? 'secondary' : 'outline'}
                    onClick={handleSave}
                    className="shrink-0 glass border-white/20 hover:border-primary/30"
                  >
                    <BookmarkPlus className="h-4 w-4" />
                    {isSaved ? 'Saved' : 'Save'}
                  </Button>
                </div>

                {/* Support Types */}
                <div className="flex flex-wrap gap-2">
                  {foundation.supportTypes.map((type) => (
                    <SupportBadge key={type} type={type} />
                  ))}
                </div>
              </div>
            </div>

            {/* About */}
            <div className="glass-strong rounded-2xl border border-white/10 p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                About the Foundation
              </h2>
              <p className="text-muted-foreground leading-relaxed">{foundation.about}</p>
            </div>

            {/* Eligibility */}
            <div className="glass-strong rounded-2xl border border-white/10 p-6 animate-slide-up" style={{ animationDelay: '0.15s' }}>
              <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <div className="p-1 rounded-full bg-success/20">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                </div>
                Eligibility Criteria
              </h2>
              <p className="text-muted-foreground leading-relaxed">{foundation.eligibility}</p>
            </div>

            {/* Required Documents */}
            <div className="glass-strong rounded-2xl border border-white/10 p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <div className="p-1 rounded-full bg-info/20">
                  <FileText className="h-4 w-4 text-info" />
                </div>
                Required Documents
              </h2>
              <ul className="space-y-2">
                {foundation.documents.map((doc, index) => (
                  <li key={index} className="flex items-start gap-2 text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mt-2 shrink-0" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            {/* Important Notice */}
            <div className="glass rounded-2xl border border-accent/30 p-6 animate-slide-up relative overflow-hidden" style={{ animationDelay: '0.25s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
              <div className="relative flex items-start gap-3">
                <div className="p-1.5 rounded-full bg-accent/20 shrink-0">
                  <AlertCircle className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Important Notice</h3>
                  <p className="text-sm text-muted-foreground">
                    This platform does not process applications. Please contact the foundation directly 
                    using the contact details provided. We only provide information for awareness purposes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Classes Supported */}
            <div className="glass-strong rounded-2xl border border-white/10 p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Classes Supported
              </h2>
              <div className="flex flex-wrap gap-2">
                {foundation.classesSupported.map((cls) => (
                  <span
                    key={cls}
                    className="px-3 py-1.5 bg-gradient-to-r from-primary/20 to-primary/10 text-primary rounded-lg text-sm font-medium border border-primary/20"
                  >
                    Class {cls}
                  </span>
                ))}
              </div>
            </div>

            {/* Deadlines */}
            {foundation.deadlines && (
              <div className="glass-strong rounded-2xl border border-white/10 p-6 animate-slide-up" style={{ animationDelay: '0.15s' }}>
                <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <div className="p-1 rounded-full bg-accent/20">
                    <Calendar className="h-4 w-4 text-accent" />
                  </div>
                  Important Dates
                </h2>
                <p className="text-muted-foreground">{foundation.deadlines}</p>
              </div>
            )}

            {/* Contact Details */}
            <div className="glass-strong rounded-2xl border border-white/10 p-6 animate-slide-up relative overflow-hidden" style={{ animationDelay: '0.2s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              
              <div className="relative">
                <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Contact Details
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded-full bg-secondary/50">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Contact Person</p>
                      <p className="font-medium text-foreground">{foundation.contactPerson}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded-full bg-primary/10">
                      <Phone className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <a 
                        href={`tel:${foundation.phone.replace(/\s+/g, '')}`} 
                        className="font-medium text-primary hover:underline"
                      >
                        {foundation.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded-full bg-primary/10">
                      <Mail className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <a 
                        href={`mailto:${foundation.email}`} 
                        className="font-medium text-primary hover:underline break-all"
                      >
                        {foundation.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
