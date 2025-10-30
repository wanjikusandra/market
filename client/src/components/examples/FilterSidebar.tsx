import FilterSidebar, { type FilterOptions } from '../FilterSidebar';
import { useState } from 'react';

export default function FilterSidebarExample() {
  const [filters, setFilters] = useState<FilterOptions>({
    categories: ["Flower"],
    strainTypes: [],
    priceRange: [0, 100],
    minRating: 0
  });

  return (
    <div className="p-8 max-w-xs">
      <FilterSidebar filters={filters} onFilterChange={setFilters} />
    </div>
  );
}
