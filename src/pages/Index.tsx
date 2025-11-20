import { Button } from "@/components/ui/button";
import { ArrowRight, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils"; // Import cn for utility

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
        <img 
          src="/ecci_logo.png" 
          alt="ECC International Logo" 
          className="w-64 h-auto mb-4" 
        />
        <p className="max-w-3xl text-lg text-gray-600 dark:text-gray-400 mb-10">
          The paramount need for sustainability reporting is driven by non-negotiable corporate responsibility and increasing regulatory requirements (e.g., Philippines SEC guidelines).

This reporting is essential for investors, analysts, and stakeholders to gain insights into a companys ESG (Environmental, Social, and Governance) performance, aiding in valuation and understanding sustainability challenges.

At ECCI, we view this reporting challenge as an opportunity. Our approach transcends mere compliance; we focus on crafting a compelling sustainability narrative that empowers decision-making. Utilizing our industry, regional, and technical expertise, we offer tailored solutions designed to streamline the entire reporting process, from strategy development to global reporting standards alignment.
        </p>
        
        <div className="space-y-4">
          <Link to="/projects">
            <Button 
              size="lg" 
              className={cn(
                "text-lg px-8 py-6",
                "bg-foreground text-background hover:bg-foreground/90" // Custom styling for black/white button
              )}
            >
              See All SR Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Index;