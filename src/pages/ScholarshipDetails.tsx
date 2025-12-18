import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getScholarshipById } from '@/data/scholarships';
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  IndianRupee, 
  Users, 
  GraduationCap, 
  FileText, 
  CheckCircle2,
  ExternalLink,
  Landmark,
  Building2
} from 'lucide-react';

const ScholarshipDetails = () => {
  const { id } = useParams<{ id: string }>();
  const scholarship = id ? getScholarshipById(id) : undefined;

  if (!scholarship) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-heading text-2xl font-bold mb-4">Scholarship Not Found</h1>
          <p className="text-muted-foreground mb-6">The scholarship you're looking for doesn't exist.</p>
          <Link to="/scholarships">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Scholarships
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const isGovernment = scholarship.category === 'government';

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link to="/scholarships" className="hover:text-primary transition-colors">Scholarships</Link>
            <span>/</span>
            <span className="text-foreground truncate">{scholarship.name}</span>
          </div>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-soft">
                <div className="flex items-start gap-4 mb-6">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-xl ${isGovernment ? 'gradient-primary' : 'gradient-accent'}`}>
                    {isGovernment ? (
                      <Landmark className="h-8 w-8 text-primary-foreground" />
                    ) : (
                      <Building2 className="h-8 w-8 text-accent-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <Badge variant={isGovernment ? "default" : "secondary"} className="mb-2">
                      {isGovernment ? 'Government Scholarship' : 'Private Scholarship'}
                    </Badge>
                    <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                      {scholarship.name}
                    </h1>
                    <p className="text-muted-foreground">{scholarship.provider}</p>
                  </div>
                </div>

                <p className="text-foreground/80 leading-relaxed">{scholarship.description}</p>
              </div>

              {/* Eligibility Criteria */}
              <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-soft">
                <h2 className="font-heading text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Eligibility Criteria
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Education Level</p>
                      <p className="text-muted-foreground">{scholarship.eligibility.education}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                    <IndianRupee className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Income Criteria</p>
                      <p className="text-muted-foreground">{scholarship.eligibility.income}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                    <Users className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Category</p>
                      <p className="text-muted-foreground">{scholarship.eligibility.category}</p>
                    </div>
                  </div>

                  {scholarship.eligibility.age && (
                    <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                      <Calendar className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Age Requirement</p>
                        <p className="text-muted-foreground">{scholarship.eligibility.age}</p>
                      </div>
                    </div>
                  )}

                  {scholarship.eligibility.other && scholarship.eligibility.other.length > 0 && (
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="font-medium text-foreground mb-2">Additional Requirements</p>
                      <ul className="space-y-2">
                        {scholarship.eligibility.other.map((req, index) => (
                          <li key={index} className="flex items-center gap-2 text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4 text-success" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Required Documents */}
              <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-soft">
                <h2 className="font-heading text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Required Documents
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {scholarship.documents.map((doc, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                    >
                      <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-foreground">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Apply Card */}
                <div className="bg-card rounded-xl border border-border p-6 shadow-soft">
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Scholarship Amount</span>
                      <span className="font-heading font-bold text-success text-lg">{scholarship.amount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Application Deadline</span>
                      <span className="font-medium text-foreground">
                        {new Date(scholarship.deadline).toLocaleDateString('en-IN', { 
                          day: 'numeric', 
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Status</span>
                      <Badge variant="default" className="bg-success text-success-foreground">
                        Open
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Link to={`/apply/${scholarship.id}`} className="block">
                      <Button variant="hero" size="lg" className="w-full">
                        Apply Now
                        <ArrowRight className="h-5 w-5" />
                      </Button>
                    </Link>
                    <a 
                      href={scholarship.applicationUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Button variant="outline" size="lg" className="w-full">
                        Official Website
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </a>
                  </div>
                </div>

                {/* Help Card */}
                <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                  <h3 className="font-heading font-semibold text-foreground mb-2">Need Help?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Have questions about this scholarship? Our support team is here to help.
                  </p>
                  <Link to="/contact">
                    <Button variant="outline" size="sm" className="w-full">
                      Contact Support
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ScholarshipDetails;
