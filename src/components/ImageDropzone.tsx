import React, { useState, useCallback, useRef } from "react";
import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { showSuccess, showError } from "@/utils/toast";

interface ImageDropzoneProps {
  value: string; // Current URL or Base64 string
  onChange: (url: string) => void;
  disabled?: boolean;
}

const ImageDropzone: React.FC<ImageDropzoneProps> = ({ value, onChange, disabled = false }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null); // Use a ref instead of ID

  const handleFileRead = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showError("Only image files are supported.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
        showSuccess("Image loaded successfully!");
      }
    };
    reader.onerror = () => {
      showError("Failed to read file.");
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      handleFileRead(file);
    }
  }, [onChange, disabled]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (disabled) return;
    setIsDragging(true);
  }, [disabled]);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileRead(e.target.files[0]);
      // Reset input value so the same file can be selected again
      e.target.value = ''; 
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("/placeholder.svg"); // Reset to default placeholder
  };

  const handleContainerClick = () => {
    if (!disabled && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const displayImage = value && value !== "/placeholder.svg";

  return (
    <div 
      className={cn(
        "relative border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer",
        disabled ? "opacity-50 cursor-not-allowed" : "hover:border-primary/70",
        isDragging ? "border-primary bg-primary/10" : "border-gray-300 dark:border-gray-700"
      )}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={handleContainerClick} // Use the ref click handler
    >
      <input
        ref={fileInputRef} // Attach ref
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        disabled={disabled}
      />

      {displayImage ? (
        <div className="relative w-full h-40">
          <img 
            src={value} 
            alt="Thumbnail preview" 
            className="w-full h-full object-contain rounded-md"
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-6 w-6 rounded-full"
            onClick={handleRemove}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center space-y-2">
          <Upload className="w-8 h-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Drag 'n' drop an image here, or click to select file
          </p>
          <p className="text-xs text-gray-500">
            (Max file size recommended: 100KB)
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageDropzone;