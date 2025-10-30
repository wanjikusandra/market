import ProductCard from '../ProductCard';
import flowerImage from '@assets/generated_images/Cannabis_flower_product_photo_d382476a.png';

export default function ProductCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ProductCard
        id="1"
        name="Purple Haze Premium"
        image={flowerImage}
        price={45.00}
        category="Flower"
        strainType="Sativa"
        thcPercent={22}
        seller={{
          name: "Green Valley Dispensary",
          rating: 4.8,
          verified: true
        }}
        onQuickView={(id) => console.log('Quick view:', id)}
        onAddToCart={(id) => console.log('Add to cart:', id)}
      />
    </div>
  );
}
