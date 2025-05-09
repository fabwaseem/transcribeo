import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  resultCount?: number;
  totalCount?: number;
}

export function SearchBar({
  searchQuery,
  onSearchChange,
  resultCount,
  totalCount,
}: SearchBarProps) {
  return (
    <div className="relative w-full sm:w-80">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search transcript..."
          className="pl-9 pr-9"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <Button
            size="icon"
            variant="ghost"
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2"
            onClick={() => onSearchChange("")}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Clear search</span>
          </Button>
        )}
      </div>
      {resultCount !== undefined && totalCount !== undefined && (
        <div className="mt-2 flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            {resultCount} of {totalCount} results
          </Badge>
          {resultCount === 0 && (
            <span className="text-xs text-muted-foreground">
              No matches found
            </span>
          )}
        </div>
      )}
    </div>
  );
}
