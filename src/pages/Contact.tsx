import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Message Sent',
      description: 'We will get back to you shortly.',
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Layout>
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl">

          <h1 className="text-2xl font-semibold text-foreground mb-6">
            Contact Us
          </h1>

          {/* Basic Contact Details */}
          <div className="mb-8 space-y-3 text-muted-foreground">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              support@scholarportal.in
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              +91 1800-XXX-XXXX
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              New Delhi, India
            </p>
          </div>

          {/* Message Form */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-soft">
            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Write your message..."
                  rows={4}
                  required
                />
              </div>

              <Button type="submit" className="w-full gap-2">
                Send Message
                <Send className="h-4 w-4" />
              </Button>

            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
