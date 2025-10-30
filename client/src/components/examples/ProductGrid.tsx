import ProductGrid from '../ProductGrid';
import flowerImage from '@assets/generated_images/Cannabis_flower_product_photo_d382476a.png';
import ediblesImage from '@assets/generated_images/Cannabis_edibles_product_photo_7a96ccc8.png';

const mockProducts = [
  {
    id: "1",
    name: "Purple Haze Premium",
    image: flowerImage,
    price: 45.00,
    category: "Flower" as const,
    strainType: "Sativa" as const,
    thcPercent: 22,
    seller: { name: "Green Valley", rating: 4.8, verified: true }
  },
  {
    id: "2",
    name: "Blueberry Gummies",
    image: ediblesImage,
    price: 25.00,
    category: "Edibles" as const,
    thcPercent: 10,
    seller: { name: "Sweet Leaf Co", rating: 4.9, verified: true }
  },
  {
    id: "3",
    name: "OG Kush",
    image: flowerImage,
    price: 50.00,
    category: "Flower" as const,
    strainType: "Hybrid" as const,
    thcPercent: 24,
    seller: { name: "Premium Buds", rating: 4.7, verified: true }
  },
  {
    id: "4",
    name: "Strawberry Chocolates",
    image: ediblesImage,
    price: 30.00,
    category: "Edibles" as const,
    thcPercent: 15,
    seller: { name: "Artisan Edibles", rating: 4.6, verified: true }
  }
];

export default function ProductGridExample() {
  return (
    <ProductGrid
      products={mockProducts}
      onQuickView={(id) => console.log('Quick view:', id)}
      onAddToCart={(id) => console.log('Add to cart:', id)}
    />
  );
}
