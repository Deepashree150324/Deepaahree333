import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-heading text-xl font-bold">
                Scholar<span className="text-primary">Portal</span>
              </span>
            </Link>
            <p className="text-background/70 text-sm">
              Your gateway to educational scholarships. Empowering students to achieve their dreams.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/scholarships" className="hover:text-primary transition-colors">Scholarships</Link></li>
              <li><Link to="/status" className="hover:text-primary transition-colors">Application Status</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Scholarship Types */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Scholarship Types</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Government Scholarships</li>
              <li>Private Scholarships</li>
              <li>Merit-based Awards</li>
              <li>Need-based Support</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                support@scholarportal.in
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                +91 1800-XXX-XXXX
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                New Delhi, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-8 pt-8 text-center text-sm text-background/50">
          <p>© 2024 ScholarPortal. All rights reserved. | Helping students achieve their dreams.</p>
        </div>
      </div>
    </footer>
  );
};
