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
In an era where corporate responsibility is non-negotiable, the need for sustainability reporting has become paramount for companies striving for long-term success. 

While sustainability reporting has increasingly become a regulatory requirement in several jurisdictions, including the Philippines (SEC guidelines), it is also a powerful tool for investors and analysts to gain insights on a company’s sustainability performance covering ESG (Environmental, Social, and Governance) aspects, to aid their analysis during valuation; and for other stakeholders to learn how the business copes with its sustainability challenges. Catering to these needs through sustainability reporting can be challenging.

At ECCI, we perceive this challenge as an opportunity for innovation and growth. Our approach to sustainability reporting goes beyond mere compliance; it’s about crafting a narrative that resonates with stakeholders and empowers decision-making. 

Through a combination of industry knowledge, regional experience, sustainability expertise and technology, we offer a suite of tailored solutions designed to streamline the reporting process – from establishing a robust sustainability strategy to aligning with global reporting standards.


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