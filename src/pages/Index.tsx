import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';

const Index = () => {
  return (
    <Layout hideFooter>
      <section className="gradient-hero min-h-[calc(100vh-64px)] flex items-center">
        <div className="container mx-auto px-4 text-center">

          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-8">
            Welcome to Scholarship Portal
          </h1>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/scholarships">
              <Button size="lg" variant="accent">
                Explore Scholarships
              </Button>
            </Link>

            <Link to="/status">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Check Application Status
              </Button>
            </Link>
          </div>

        </div>
      </section>
    </Layout>
  );
};

export default Index;
