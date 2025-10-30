import ShoppingCartDrawer from '../ShoppingCartDrawer';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import flowerImage from '@assets/generated_images/Cannabis_flower_product_photo_d382476a.png';

const mockItems = [
  {
    id: "1",
    name: "Purple Haze Premium",
    image: flowerImage,
    price: 45.00,
    quantity: 2,
    seller: "Green Valley"
  },
  {
    id: "2",
    name: "OG Kush",
    image: flowerImage,
    price: 50.00,
    quantity: 1,
    seller: "Premium Buds"
  }
];

export default function ShoppingCartDrawerExample() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(mockItems);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Cart ({items.length})</Button>
      <ShoppingCartDrawer
        open={open}
        onOpenChange={setOpen}
        items={items}
        onUpdateQuantity={(id, quantity) => {
          setItems(items.map(item => 
            item.id === id ? { ...item, quantity } : item
          ));
        }}
        onRemoveItem={(id) => {
          setItems(items.filter(item => item.id !== id));
        }}
        onCheckout={() => console.log('Checkout clicked')}
        onContinueShopping={() => setOpen(false)}
      />
    </div>
  );
}
