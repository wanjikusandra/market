import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import ProductGrid from "@/components/ProductGrid";
import ShoppingCartDrawer from "@/components/ShoppingCartDrawer";
import FilterSidebar, { type FilterOptions } from "@/components/FilterSidebar";
import { Button } from "@/components/ui/button";
import { type CartItem } from "@/components/ShoppingCartDrawer";
import { type ProductCardProps } from "@/components/ProductCard";
import flowerImage from "@assets/generated_images/Cannabis_flower_product_photo_d382476a.png";
import ediblesImage from "@assets/generated_images/Cannabis_edibles_product_photo_7a96ccc8.png";

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showProducts, setShowProducts] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    categories: [],
    strainTypes: [],
    priceRange: [0, 200],
    minRating: 0
  });

  const mockProducts: ProductCardProps[] = [
    {
      id: "1",
      name: "Purple Haze Premium",
      image: flowerImage,
      price: 45.00,
      category: "Flower",
      strainType: "Sativa",
      thcPercent: 22,
      seller: { name: "Green Valley Dispensary", rating: 4.8, verified: true }
    },
    {
      id: "2",
      name: "Blueberry Gummies",
      image: ediblesImage,
      price: 25.00,
      category: "Edibles",
      thcPercent: 10,
      seller: { name: "Sweet Leaf Co", rating: 4.9, verified: true }
    },
    {
      id: "3",
      name: "OG Kush",
      image: flowerImage,
      price: 50.00,
      category: "Flower",
      strainType: "Hybrid",
      thcPercent: 24,
      seller: { name: "Premium Buds", rating: 4.7, verified: true }
    },
    {
      id: "4",
      name: "Northern Lights",
      image: flowerImage,
      price: 42.00,
      category: "Flower",
      strainType: "Indica",
      thcPercent: 20,
      seller: { name: "Mountain High", rating: 4.6, verified: true }
    },
    {
      id: "5",
      name: "Strawberry Chocolates",
      image: ediblesImage,
      price: 30.00,
      category: "Edibles",
      thcPercent: 15,
      seller: { name: "Artisan Edibles", rating: 4.8, verified: true }
    },
    {
      id: "6",
      name: "Sour Diesel",
      image: flowerImage,
      price: 48.00,
      category: "Flower",
      strainType: "Sativa",
      thcPercent: 23,
      seller: { name: "Green Valley Dispensary", rating: 4.8, verified: true }
    },
    {
      id: "7",
      name: "Mango Gummies",
      image: ediblesImage,
      price: 28.00,
      category: "Edibles",
      thcPercent: 12,
      seller: { name: "Sweet Leaf Co", rating: 4.9, verified: true }
    },
    {
      id: "8",
      name: "Blue Dream",
      image: flowerImage,
      price: 46.00,
      category: "Flower",
      strainType: "Hybrid",
      thcPercent: 21,
      seller: { name: "Premium Buds", rating: 4.7, verified: true }
    }
  ];

  const handleAddToCart = (productId: string) => {
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find(item => item.id === productId);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: 1,
        seller: product.seller.name
      }]);
    }
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
      />

      {!showProducts ? (
        <>
          <HeroSection
            onShopNowClick={() => setShowProducts(true)}
            onLearnMoreClick={() => console.log('Learn more')}
          />
          <CategorySection onCategoryClick={() => setShowProducts(true)} />
        </>
      ) : (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold" data-testid="text-products-title">Shop Products</h1>
            <Button variant="outline" onClick={() => setShowProducts(false)} data-testid="button-back-home">
              Back to Home
            </Button>
          </div>
          
          <div className="flex gap-8">
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <FilterSidebar filters={filters} onFilterChange={setFilters} />
            </aside>
            
            <div className="flex-1">
              <ProductGrid
                products={mockProducts}
                onAddToCart={handleAddToCart}
                onQuickView={(id) => console.log('Quick view:', id)}
              />
            </div>
          </div>
        </div>
      )}

      <ShoppingCartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => console.log('Checkout')}
        onContinueShopping={() => setCartOpen(false)}
      />
    </div>
  );
}
