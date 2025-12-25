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
  User
} from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function FoundationDetails() {
  const { id } = useParams();
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(false);
  
  const foundation = foundations.find((f) => f.id === id);

  if (!foundation) {
    return (
      <Layout>
        <div className="container-page text-center py-16">
          <h1 className="text-2xl font-bold text-foreground mb-4">Foundation Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The foundation you're looking for doesn't exist.
          </p>
          <Button asChild>
            <Link to="/foundations">
              <ArrowLeft className="h-4 w-4" />
              Back to Foundations
            </Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const handleSave = () => {
    setIsSaved(!isSaved);
    toast({
      title: isSaved ? 'Removed from saved' : 'Saved for later',
      description: isSaved 
        ? 'Foundation removed from your list' 
        : 'You can find this in your saved foundations',
    });
  };

  return (
    <Layout>
      <div className="container-page">
        {/* Back Button */}
        <Link
          to="/foundations"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Foundations
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="bg-card rounded-xl border border-border p-6 shadow-card">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-foreground mb-2">
                    {foundation.name}
                  </h1>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{foundation.location}, {foundation.district}</span>
                  </div>
                </div>
                <Button
                  variant={isSaved ? 'secondary' : 'outline'}
                  onClick={handleSave}
                  className="shrink-0"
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

            {/* About */}
            <div className="bg-card rounded-xl border border-border p-6 shadow-card">
              <h2 className="font-semibold text-foreground mb-3">About the Foundation</h2>
              <p className="text-muted-foreground leading-relaxed">{foundation.about}</p>
            </div>

            {/* Eligibility */}
            <div className="bg-card rounded-xl border border-border p-6 shadow-card">
              <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-success" />
                Eligibility Criteria
              </h2>
              <p className="text-muted-foreground leading-relaxed">{foundation.eligibility}</p>
            </div>

            {/* Required Documents */}
            <div className="bg-card rounded-xl border border-border p-6 shadow-card">
              <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <FileText className="h-5 w-5 text-info" />
                Required Documents
              </h2>
              <ul className="space-y-2">
                {foundation.documents.map((doc, index) => (
                  <li key={index} className="flex items-start gap-2 text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            {/* Important Notice */}
            <div className="bg-accent/10 border border-accent/30 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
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
            <div className="bg-card rounded-xl border border-border p-6 shadow-card">
              <h2 className="font-semibold text-foreground mb-3">Classes Supported</h2>
              <div className="flex flex-wrap gap-2">
                {foundation.classesSupported.map((cls) => (
                  <span
                    key={cls}
                    className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm font-medium"
                  >
                    Class {cls}
                  </span>
                ))}
              </div>
            </div>

            {/* Deadlines */}
            {foundation.deadlines && (
              <div className="bg-card rounded-xl border border-border p-6 shadow-card">
                <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-accent" />
                  Important Dates
                </h2>
                <p className="text-muted-foreground">{foundation.deadlines}</p>
              </div>
            )}

            {/* Contact Details */}
            <div className="bg-card rounded-xl border border-border p-6 shadow-card">
              <h2 className="font-semibold text-foreground mb-4">Contact Details</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Contact Person</p>
                    <p className="font-medium text-foreground">{foundation.contactPerson}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a 
                      href={`tel:${foundation.phone}`} 
                      className="font-medium text-primary hover:underline"
                    >
                      {foundation.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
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
    </Layout>
  );
}
