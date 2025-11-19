import { Button } from "@/components/ui/button";
import { ArrowRight, Lock, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="w-full p-4 flex justify-end">
        <Link to="/admin/login">
          <Button variant="ghost" size="sm" className="flex items-center gap-1">
            <Lock className="h-4 w-4" /> Admin
          </Button>
        </Link>
      </header>
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center justify-center text-center">
        
        <Leaf className="h-16 w-16 text-primary mb-4" />
        
        <h1 className="text-6xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-gray-50">
          Pioneering <span className="text-primary">Sustainable Solutions</span>
        </h1>
        <p className="max-w-3xl text-xl text-gray-600 dark:text-gray-400 mb-10">
          Driving global change through strategic environmental, social, and governance (ESG) initiatives. We partner with clients to build a resilient and responsible future.
        </p>
        
        <div className="space-y-4">
          <Link to="/projects">
            <Button size="lg" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl">
              Explore Our Impact Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground">View our portfolio of environmental and social responsibility projects.</p>
        </div>
      </main>
    </div>
  );
};

export default Index;