import { Link } from 'react-router-dom';
import { Calendar, IndianRupee, Users, ArrowRight, Building2, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Scholarship } from '@/data/scholarships';
import { cn } from '@/lib/utils';

interface ScholarshipCardProps {
  scholarship: Scholarship;
  index?: number;
}

export const ScholarshipCard = ({ scholarship, index = 0 }: ScholarshipCardProps) => {
  const isGovernment = scholarship.category === 'government';

  return (
    <div 
      className="group bg-card rounded-xl border border-border shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1 overflow-hidden animate-fade-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Header */}
      <div className={cn(
        "p-4 flex items-center gap-3",
        isGovernment ? "bg-primary/5" : "bg-accent/10"
      )}>
        <div className={cn(
          "flex h-12 w-12 items-center justify-center rounded-lg",
          isGovernment ? "gradient-primary" : "gradient-accent"
        )}>
          {isGovernment ? (
            <Landmark className="h-6 w-6 text-primary-foreground" />
          ) : (
            <Building2 className="h-6 w-6 text-accent-foreground" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <Badge variant={isGovernment ? "default" : "secondary"} className="mb-1">
            {isGovernment ? 'Government' : 'Private'}
          </Badge>
          <p className="text-xs text-muted-foreground truncate">{scholarship.provider}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {scholarship.name}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {scholarship.description}
        </p>

        {/* Key Info */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <IndianRupee className="h-4 w-4 text-success" />
            <span className="font-semibold text-success">{scholarship.amount}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Deadline: {new Date(scholarship.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span className="truncate">{scholarship.eligibility.category}</span>
          </div>
        </div>

        {/* Eligibility Preview */}
        <div className="bg-muted/50 rounded-lg p-3 mb-4">
          <p className="text-xs font-medium text-muted-foreground mb-1">Education Level</p>
          <p className="text-sm text-foreground">{scholarship.eligibility.education}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link to={`/scholarships/${scholarship.id}`} className="flex-1">
            <Button variant="outline" className="w-full" size="sm">
              View Details
            </Button>
          </Link>
          <Link to={`/apply/${scholarship.id}`}>
            <Button variant="hero" size="sm" className="gap-1">
              Apply <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
