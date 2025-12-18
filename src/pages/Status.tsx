import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockApplications, Application } from '@/data/applications';
import {
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  FileQuestion,
} from 'lucide-react';

/* ---------- Helper Functions ---------- */

const getStatusLabel = (status: Application['status']) => {
  switch (status) {
    case 'approved':
      return 'Approved';
    case 'rejected':
      return 'Rejected';
    case 'documents-requested':
      return 'Documents Requested';
    case 'under-review':
      return 'Under Review';
    default:
      return 'Pending';
  }
};

const getStatusColor = (status: Application['status']) => {
  switch (status) {
    case 'approved':
      return 'bg-success text-success-foreground';
    case 'rejected':
      return 'bg-destructive text-destructive-foreground';
    case 'documents-requested':
      return 'bg-warning text-warning-foreground';
    case 'under-review':
      return 'bg-info text-info-foreground';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getStatusIcon = (status: Application['status']) => {
  switch (status) {
    case 'approved':
      return CheckCircle2;
    case 'rejected':
      return XCircle;
    case 'documents-requested':
      return FileQuestion;
    default:
      return Clock;
  }
};

/* ---------- Component ---------- */

const Status = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [result, setResult] = useState<Application | null>(null);

  const handleSearch = () => {
    const found = mockApplications.find(
      (app) =>
        app.id.toLowerCase() === searchQuery.toLowerCase() ||
        app.applicantName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setResult(found || null);
  };

  return (
    <Layout>
      <section className="py-12 bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 max-w-2xl">

          {/* Page Title */}
          <h1 className="text-2xl font-semibold text-center mb-6">
            Track Application Status
          </h1>

          {/* Search Box */}
          <div className="flex gap-3 mb-8">
            <Input
              placeholder="Enter Application ID or Name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button onClick={handleSearch}>
              Track
            </Button>
          </div>

          {/* Result Card */}
          {result && (
            <div className="bg-card border border-border rounded-xl p-5 shadow-soft flex items-center justify-between">

              {/* Left */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  {(() => {
                    const StatusIcon = getStatusIcon(result.status);
                    return <StatusIcon className="h-6 w-6 text-primary" />;
                  })()}
                </div>

                <div>
                  <p className="font-mono text-sm text-muted-foreground">
                    {result.id}
                  </p>
                  <h3 className="font-semibold text-foreground">
                    {result.scholarshipName}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Applicant: {result.applicantName}
                  </p>
                </div>
              </div>

              {/* Right */}
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <Badge className={getStatusColor(result.status)}>
                    {getStatusLabel(result.status)}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1 justify-end">
                    <Calendar className="h-3 w-3" />
                    Applied:{' '}
                    {new Date(result.appliedDate).toLocaleDateString('en-IN')}
                  </p>
                </div>

                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          )}

          {/* No Result */}
          {searchQuery && !result && (
            <p className="text-center text-muted-foreground mt-6">
              No application found.
            </p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Status;
