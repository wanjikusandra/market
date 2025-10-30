import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Candy, Droplet, Sparkles } from "lucide-react";

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
}

function CategoryCard({ icon, title, description, onClick }: CategoryCardProps) {
  return (
    <Card 
      className="hover-elevate cursor-pointer transition-all"
      onClick={onClick}
      data-testid={`card-category-${title.toLowerCase()}`}
    >
      <CardContent className="p-6 text-center">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-full bg-primary/10 text-primary">
            {icon}
          </div>
        </div>
        <h3 className="font-semibold text-lg mb-2" data-testid={`text-category-title-${title.toLowerCase()}`}>
          {title}
        </h3>
        <p className="text-sm text-muted-foreground" data-testid={`text-category-desc-${title.toLowerCase()}`}>
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

interface CategorySectionProps {
  onCategoryClick?: (category: string) => void;
}

export default function CategorySection({ onCategoryClick }: CategorySectionProps) {
  const categories = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: "Flower",
      description: "Premium cannabis buds from top growers"
    },
    {
      icon: <Candy className="h-8 w-8" />,
      title: "Edibles",
      description: "Delicious treats and beverages"
    },
    {
      icon: <Droplet className="h-8 w-8" />,
      title: "Concentrates",
      description: "High-potency oils and extracts"
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "Accessories",
      description: "Everything you need to enjoy"
    }
  ];

  return (
    <section className="w-full py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-category-section-title">
            Shop by Category
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-category-section-subtitle">
            Find exactly what you're looking for in our curated collections
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              {...category}
              onClick={() => {
                onCategoryClick?.(category.title);
                console.log('Category clicked:', category.title);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
