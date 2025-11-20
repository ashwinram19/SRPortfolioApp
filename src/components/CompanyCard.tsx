import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface CompanyGroup {
  name: string;
  projectCount: number;
  latestProjectCover: string;
}

interface CompanyCardProps {
  company: CompanyGroup;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ company }) => {
  // Link to the /projects page with a query parameter for filtering
  const linkTo = `/projects?company=${encodeURIComponent(company.name)}`; 

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-xl h-full flex flex-col">
      <div className="relative h-32 w-full bg-muted flex items-center justify-center">
        {/* Placeholder for cover image/thumbnail */}
        <img
          src={company.latestProjectCover}
          alt={`Cover for ${company.name}`}
          className="w-full h-full object-cover opacity-50"
        />
        <Building className="absolute w-10 h-10 text-primary/80" />
      </div>
      <CardHeader className="pb-2 flex-grow">
        <CardTitle className="text-xl line-clamp-2">{company.name}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4">
          {company.projectCount} {company.projectCount === 1 ? 'Project' : 'Projects'}
        </p>
        <Link to={linkTo}>
            <Button variant="outline" className="w-full">
                View Reports <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default CompanyCard;