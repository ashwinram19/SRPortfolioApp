import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Calendar, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import BackButton from '@/components/BackButton';

const PortfolioSelection = () => {
  return (
    <div className="min-h-screen container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <BackButton fallbackPath="/" />
      </div>
      <h1 className="text-4xl font-bold text-center mb-4">Explore Our SR Projects</h1>
      <p className="text-center text-lg text-muted-foreground mb-10">
        Choose how you would like to view our portfolio of Sustainability Reports.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        {/* Option 1: View by Year */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <Calendar className="w-8 h-8 text-primary mb-2" />
            <CardTitle>View by Year</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Browse all projects organized chronologically by the year of publication.
            </p>
            <Link to="/projects">
              <Button className="w-full">
                View by Year <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Option 2: View by Company (Placeholder link for next step) */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <Building className="w-8 h-8 text-primary mb-2" />
            <CardTitle>View by Company</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Browse projects grouped by the client company name.
            </p>
            <Link to="/companies">
              <Button variant="secondary" className="w-full">
                View by Company <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PortfolioSelection;