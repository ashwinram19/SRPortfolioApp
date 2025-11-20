import * as React from "react";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { getUniqueClientCompanies } from "@/utils/projectStorage";

interface ClientCompanyComboboxProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const ClientCompanyCombobox: React.FC<ClientCompanyComboboxProps> = ({ value, onChange, disabled }) => {
  const [open, setOpen] = React.useState(false);
  const [companies, setCompanies] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [inputValue, setInputValue] = React.useState(value);

  React.useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const data = await getUniqueClientCompanies();
        setCompanies(data);
      } catch (error) {
        console.error("Failed to fetch client companies:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  React.useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleSelect = (currentValue: string) => {
    onChange(currentValue === value ? "" : currentValue);
    setInputValue(currentValue);
    setOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange(newValue);
  };

  // If the user types a value that is not in the list, we still want to accept it.
  const handleBlur = () => {
    onChange(inputValue);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
          disabled={disabled || isLoading}
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : value ? (
            value
          ) : (
            "Select client company..."
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command shouldFilter={false}>
          <CommandInput 
            placeholder="Search or type new company..." 
            value={inputValue}
            onValueChange={setInputValue}
            onChange={handleInputChange}
            onBlur={handleBlur}
          />
          <CommandList>
            <CommandEmpty>
              {inputValue ? `Create new company: "${inputValue}"` : "No companies found."}
            </CommandEmpty>
            <CommandGroup>
              {companies.map((company) => (
                <CommandItem
                  key={company}
                  value={company}
                  onSelect={() => handleSelect(company)}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === company ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {company}
                </CommandItem>
              ))}
            </CommandGroup>
            {/* Option to select the currently typed input if it's new */}
            {inputValue && !companies.includes(inputValue) && (
                <CommandItem
                    key="new-input"
                    value={inputValue}
                    onSelect={() => handleSelect(inputValue)}
                    className="text-primary"
                >
                    <Check className="mr-2 h-4 w-4 opacity-0" />
                    Use new name: "{inputValue}"
                </CommandItem>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default ClientCompanyCombobox;