import { Button } from "@/components/ui/button";
import { ArrowRight, Lock } from "lucide-react";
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
        <h1 className="text-6xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-gray-50">
          ECC <span className="text-primary">International</span>
        </h1>
        <p className="max-w-3xl text-xl text-gray-600 dark:text-gray-400 mb-10">
         As a leading process improvement solutions provider in Southeast Asia, we harness our industry experience, global expertise and regional footprint to help our customers achieve better performance – our solutions range from maturity assessments and management systems implementation to certification and process automation across multiple domains and industries.

         

        </p>
        
        <div className="space-y-4">
          <Link to="/projects">
            <Button size="lg" className="text-lg px-8 py-6">
              See All SR Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground">Organized by year and client company.</p>
        </div>
      </main>
    </div>
  );
};

export default Index;