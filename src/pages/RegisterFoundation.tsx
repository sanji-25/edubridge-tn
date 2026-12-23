import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { districts, supportTypes, classOptions } from '@/data/foundations';
import { CheckCircle2, AlertCircle, Building2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialFormData = {
  name: '',
  district: '',
  supportTypes: [] as string[],
  classes: [] as number[],
  eligibility: '',
  contactPerson: '',
  phone: '',
  email: '',
};

export default function RegisterFoundation() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const handleSupportTypeChange = (type: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      supportTypes: checked
        ? [...prev.supportTypes, type]
        : prev.supportTypes.filter((t) => t !== type),
    }));
  };

  const handleClassChange = (cls: number, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      classes: checked
        ? [...prev.classes, cls]
        : prev.classes.filter((c) => c !== cls),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName || !formData.district || formData.supportTypes.length === 0 || formData.classes.length === 0) {
      toast({
        title: 'Please fill all required fields',
        description: 'Foundation name, district, support types, and classes are required.',
        variant: 'destructive',
      });
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast({
        title: 'Invalid email address',
        description: 'Please enter a valid email address.',
        variant: 'destructive',
      });
      return;
    }

    if (trimmedPhone && trimmedPhone.replace(/\D/g, '').length < 7) {
      toast({
        title: 'Invalid phone number',
        description: 'Please enter a valid contact phone number.',
        variant: 'destructive',
      });
      return;
    }

    setFormData(initialFormData);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast({
      title: 'Foundation details submitted!',
      description: 'Thank you. Your details will be reviewed and published soon.',
    });
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setIsSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <Layout>
        <div className="container-page">
          <div className="max-w-xl mx-auto text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-success/10 rounded-full mb-6">
              <CheckCircle2 className="h-10 w-10 text-success" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-4">
              Thank You!
            </h1>
            <p className="text-muted-foreground mb-6">
              Your foundation details have been submitted successfully. 
              Our team will review the information and publish it on the platform.
            </p>
            <Button onClick={handleReset}>
              Submit Another Foundation
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-page">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Building2 className="h-8 w-8 text-primary" />
            </div>
            <h1 className="section-header">Register Your Foundation</h1>
            <p className="section-subheader">
              உங்கள் அறக்கட்டளையை பதிவு செய்யுங்கள்
            </p>
          </div>

          {/* Info Notice */}
          <div className="bg-info/10 border border-info/30 rounded-xl p-4 mb-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-info shrink-0 mt-0.5" />
              <p className="text-sm text-foreground">
                This registration is for information listing only. We help students discover 
                your foundation but do not process applications on your behalf.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Foundation Name */}
            <div className="space-y-2">
              <label htmlFor="foundation-name" className="text-sm font-medium text-foreground">
                Foundation Name <span className="text-destructive">*</span>
              </label>
              <Input
                id="foundation-name"
                placeholder="Enter foundation name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-card"
              />
            </div>

            {/* District */}
            <div className="space-y-2">
              <label htmlFor="foundation-district" className="text-sm font-medium text-foreground">
                District <span className="text-destructive">*</span>
              </label>
              <Select value={formData.district} onValueChange={(value) => setFormData({ ...formData, district: value })}>
                <SelectTrigger id="foundation-district" className="bg-card">
                  <SelectValue placeholder="Select district" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {districts.map((district) => (
                    <SelectItem key={district} value={district}>
                      {district}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Support Types */}
            <div className="space-y-3">
              <span className="block text-sm font-medium text-foreground">
                Support Types Offered <span className="text-destructive">*</span>
              </span>
              <div className="grid grid-cols-2 gap-3">
                {supportTypes.map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
                  >
                    <Checkbox
                      checked={formData.supportTypes.includes(type)}
                      onCheckedChange={(checked) => handleSupportTypeChange(type, checked === true)}
                    />
                    <span className="text-sm text-foreground">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Classes Supported */}
            <div className="space-y-3">
              <span className="block text-sm font-medium text-foreground">
                Classes Supported <span className="text-destructive">*</span>
              </span>
              <div className="flex flex-wrap gap-3">
                {classOptions.map((cls) => (
                  <label
                    key={cls}
                    className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
                  >
                    <Checkbox
                      checked={formData.classes.includes(cls)}
                      onCheckedChange={(checked) => handleClassChange(cls, checked === true)}
                    />
                    <span className="text-sm text-foreground">Class {cls}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="space-y-2">
              <label htmlFor="foundation-eligibility" className="text-sm font-medium text-foreground">
                Eligibility Criteria
              </label>
              <Textarea
                id="foundation-eligibility"
                placeholder="Describe the eligibility requirements for students..."
                value={formData.eligibility}
                onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
                className="bg-card min-h-[100px]"
              />
            </div>

            {/* Contact Person */}
            <div className="space-y-2">
              <label htmlFor="foundation-contact" className="text-sm font-medium text-foreground">
                Contact Person Name
              </label>
              <Input
                id="foundation-contact"
                placeholder="Name of contact person"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                className="bg-card"
              />
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="foundation-phone" className="text-sm font-medium text-foreground">
                  Phone Number
                </label>
                <Input
                  id="foundation-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-card"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="foundation-email" className="text-sm font-medium text-foreground">
                  Email Address
                </label>
                <Input
                  id="foundation-email"
                  type="email"
                  placeholder="contact@foundation.org"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-card"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" size="lg" className="w-full">
              Submit Foundation Details
            </Button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
