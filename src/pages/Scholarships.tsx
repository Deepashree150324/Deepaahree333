import { Layout } from '@/components/layout/Layout';
import { scholarships } from '@/data/scholarships';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Scholarships = () => {
  return (
    <Layout>
      <section className="py-10 bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">

          <h1 className="text-2xl font-bold text-foreground mb-6">
            Scholarships
          </h1>

          <div className="space-y-4">
            {scholarships.map((scholarship) => (
              <div
                key={scholarship.id}
                className="bg-card border border-border rounded-xl px-6 py-4 flex items-center justify-between shadow-soft"
              >
                {/* Left */}
                <div>
                  <h2 className="font-semibold text-foreground">
                    {scholarship.name}
                  </h2>

                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <Calendar className="h-4 w-4" />
                    Deadline: {scholarship.deadline}
                  </p>
                </div>

                {/* Right */}
                <div className="flex gap-3">
                  <Link to={`/scholarships/${scholarship.id}`}>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </Layout>
  );
};

export default Scholarships;
