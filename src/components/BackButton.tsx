import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  fallbackPath?: string;
  className?: string;
}

const BackButton: React.FC<BackButtonProps> = ({ fallbackPath = '/', className }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    // Check if there is history to go back to
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      // Fallback to a specific path if no history exists (e.g., direct link access)
      navigate(fallbackPath);
    }
  };

  return (
    <Button 
      variant="ghost" 
      onClick={handleBack} 
      className={className}
    >
      <ArrowLeft className="h-4 w-4 mr-2" /> Back
    </Button>
  );
};

export default BackButton;