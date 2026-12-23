import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <div className="container-page flex min-h-[60vh] items-center justify-center">
        <div className="glass-strong rounded-2xl border border-white/10 p-10 text-center max-w-md w-full">
          <h1 className="mb-3 text-5xl font-display font-bold gradient-text">404</h1>
          <p className="mb-6 text-lg text-muted-foreground">Oops! Page not found</p>
          <Button asChild variant="hero">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Return to Home
            </Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
