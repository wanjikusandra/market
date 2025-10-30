import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";

export interface FilterOptions {
  categories: string[];
  strainTypes: string[];
  priceRange: [number, number];
  minRating: number;
}

interface FilterSidebarProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

export default function FilterSidebar({ filters, onFilterChange }: FilterSidebarProps) {
  const categories = ["Flower", "Edibles", "Concentrates", "Accessories"];
  const strainTypes = ["Indica", "Sativa", "Hybrid"];

  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: newCategories });
    console.log('Category filter:', newCategories);
  };

  const toggleStrainType = (type: string) => {
    const newTypes = filters.strainTypes.includes(type)
      ? filters.strainTypes.filter(t => t !== type)
      : [...filters.strainTypes, type];
    onFilterChange({ ...filters, strainTypes: newTypes });
    console.log('Strain filter:', newTypes);
  };

  const handlePriceChange = (value: number[]) => {
    onFilterChange({ ...filters, priceRange: [value[0], value[1]] });
    console.log('Price range:', value);
  };

  return (
    <Card className="p-6 sticky top-20">
      <h3 className="font-semibold text-lg mb-4" data-testid="text-filters-title">Filters</h3>
      
      <div className="space-y-6">
        <div>
          <Label className="text-base mb-3 block" data-testid="label-category">Category</Label>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category}`}
                  checked={filters.categories.includes(category)}
                  onCheckedChange={() => toggleCategory(category)}
                  data-testid={`checkbox-category-${category.toLowerCase()}`}
                />
                <label
                  htmlFor={`category-${category}`}
                  className="text-sm cursor-pointer"
                >
                  {category}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <Label className="text-base mb-3 block" data-testid="label-strain">Strain Type</Label>
          <div className="space-y-2">
            {strainTypes.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`strain-${type}`}
                  checked={filters.strainTypes.includes(type)}
                  onCheckedChange={() => toggleStrainType(type)}
                  data-testid={`checkbox-strain-${type.toLowerCase()}`}
                />
                <label
                  htmlFor={`strain-${type}`}
                  className="text-sm cursor-pointer"
                >
                  {type}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <Label className="text-base mb-3 block" data-testid="label-price">
            Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
          </Label>
          <Slider
            min={0}
            max={200}
            step={5}
            value={filters.priceRange}
            onValueChange={handlePriceChange}
            className="mt-2"
            data-testid="slider-price"
          />
        </div>
      </div>
    </Card>
  );
}
