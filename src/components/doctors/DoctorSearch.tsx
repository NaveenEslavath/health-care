import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import { specializations } from "@/data/doctors";

interface DoctorSearchProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedSpecialization: string;
  setSelectedSpecialization: (spec: string) => void;
  availableOnly: boolean;
  setAvailableOnly: (available: boolean) => void;
}

export default function DoctorSearch({
  searchTerm,
  setSearchTerm,
  selectedSpecialization,
  setSelectedSpecialization,
  availableOnly,
  setAvailableOnly
}: DoctorSearchProps) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-card border border-white/20">
      <div className="flex flex-col gap-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Search doctors by name or specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 text-base border-primary/20 focus:border-primary shadow-soft"
          />
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="w-4 h-4" />
            Filters
          </Button>
          
          {(selectedSpecialization !== "All Specializations" || availableOnly) && (
            <Button
              variant="ghost"
              onClick={() => {
                setSelectedSpecialization("All Specializations");
                setAvailableOnly(false);
              }}
              className="text-primary hover:text-primary-glow"
            >
              Clear Filters
            </Button>
          )}
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="grid md:grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg border border-muted animate-fade-in">
            {/* Specialization Filter */}
            <div>
              <label className="block text-sm font-medium mb-2">Specialization</label>
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            {/* Availability Filter */}
            <div>
              <label className="block text-sm font-medium mb-2">Availability</label>
              <div className="flex items-center gap-2 h-10">
                <input
                  type="checkbox"
                  id="available-only"
                  checked={availableOnly}
                  onChange={(e) => setAvailableOnly(e.target.checked)}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor="available-only" className="text-sm">
                  Show only available doctors
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}