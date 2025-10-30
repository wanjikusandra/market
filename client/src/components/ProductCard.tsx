import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart, Eye } from "lucide-react";
import { useState } from "react";

export interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  category: "Flower" | "Edibles" | "Concentrates" | "Accessories";
  strainType?: "Indica" | "Sativa" | "Hybrid";
  thcPercent?: number;
  seller: {
    name: string;
    rating: number;
    verified: boolean;
  };
  onQuickView?: (id: string) => void;
  onAddToCart?: (id: string) => void;
}

export default function ProductCard({ 
  id, 
  name, 
  image, 
  price, 
  category, 
  strainType, 
  thcPercent,
  seller,
  onQuickView,
  onAddToCart 
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    onQuickView?.(id);
    console.log('Quick view:', id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    onAddToCart?.(id);
    console.log('Add to cart:', id);
  };

  return (
    <Card 
      className="group overflow-hidden hover-elevate transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-product-${id}`}
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="secondary" data-testid={`badge-category-${id}`}>
            {category}
          </Badge>
          {strainType && (
            <Badge variant="outline" className="bg-background/80 backdrop-blur" data-testid={`badge-strain-${id}`}>
              {strainType}
            </Badge>
          )}
        </div>
        {isHovered && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleQuickView}
              data-testid={`button-quick-view-${id}`}
            >
              <Eye className="h-4 w-4 mr-2" />
              Quick View
            </Button>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <span data-testid={`text-seller-${id}`}>{seller.name}</span>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-primary text-primary" />
            <span data-testid={`text-rating-${id}`}>{seller.rating.toFixed(1)}</span>
          </div>
        </div>

        {thcPercent && (
          <p className="text-xs text-muted-foreground mb-3" data-testid={`text-thc-${id}`}>
            THC: {thcPercent}%
          </p>
        )}

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold" data-testid={`text-price-${id}`}>
            ${price.toFixed(2)}
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          onClick={handleAddToCart}
          data-testid={`button-add-to-cart-${id}`}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
