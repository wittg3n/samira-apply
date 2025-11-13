
"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Search, SlidersHorizontal, Tag, University, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface MultiSelectFilterProps {
  options: string[];
  selected: string[];
  onChange: React.Dispatch<React.SetStateAction<string[]>>;
  placeholder: string;
  icon: React.ReactNode;
}

function MultiSelectFilter({
  options,
  selected,
  onChange,
  placeholder,
  icon
}: MultiSelectFilterProps) {
  const [open, setOpen] = React.useState(false);

  const handleSelect = (option: string) => {
    onChange((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between h-12 text-sm"
        >
          <div className="flex items-center gap-2">
            {icon}
            {selected.length > 0 ? `${selected.length} sélectionné(s)` : placeholder}
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Rechercher..." />
          <CommandList>
            <CommandEmpty>Aucun résultat.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option}
                  onSelect={() => handleSelect(option)}
                  className="cursor-pointer"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selected.includes(option) ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {option}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

interface FilterControlsProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  tags: string[];
  selectedTags: string[];
  onTagChange: (value: string[]) => void;
  universities: string[];
  selectedUniversities: string[];
  onUniversityChange: (value: string[]) => void;
}

export function FilterControls({
  searchQuery,
  onSearchChange,
  tags,
  selectedTags,
  onTagChange,
  universities,
  selectedUniversities,
  onUniversityChange,
}: FilterControlsProps) {
  const clearFilters = () => {
    onSearchChange("");
    onTagChange([]);
    onUniversityChange([]);
  };
  const hasFilters = searchQuery || selectedTags.length > 0 || selectedUniversities.length > 0;

  return (
    <Card className="sticky top-8">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="font-headline flex items-center gap-2 text-xl">
          <SlidersHorizontal className="h-5 w-5 text-primary"/>
          Filtres
        </CardTitle>
        {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs">
                <X className="mr-1 h-3 w-3"/>
                Effacer
            </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
            type="text"
            placeholder="Rechercher par titre..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-12 text-sm"
            />
        </div>
        <div className="space-y-2">
            <MultiSelectFilter
                options={tags}
                selected={selectedTags}
                onChange={onTagChange}
                placeholder="Filtrer par tag"
                icon={<Tag className="h-4 w-4 text-muted-foreground"/>}
            />
        </div>
        <div className="space-y-2">
            <MultiSelectFilter
                options={universities}
                selected={selectedUniversities}
                onChange={onUniversityChange}
                placeholder="Filtrer par université"
                icon={<University className="h-4 w-4 text-muted-foreground"/>}
            />
        </div>
        <div className="space-y-3 pt-2">
            {(selectedTags.length > 0 || selectedUniversities.length > 0) &&
             <h4 className="text-sm font-medium text-muted-foreground">Filtres actifs:</h4>
            }
            <div className="flex flex-wrap gap-2">
                {selectedTags.map(tag => (
                    <Badge key={tag} variant="secondary" className="pr-1">
                        {tag}
                        <button onClick={() => onTagChange(selectedTags.filter(t => t !== tag))} className="ml-1 rounded-full p-0.5 hover:bg-destructive/20 text-destructive">
                            <X className="h-3 w-3"/>
                        </button>
                    </Badge>
                ))}
                {selectedUniversities.map(uni => (
                    <Badge key={uni} variant="secondary" className="pr-1">
                        {uni}
                        <button onClick={() => onUniversityChange(selectedUniversities.filter(u => u !== uni))} className="ml-1 rounded-full p-0.5 hover:bg-destructive/20 text-destructive">
                            <X className="h-3 w-3"/>
                        </button>
                    </Badge>
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
