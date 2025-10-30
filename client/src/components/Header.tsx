import { ShoppingCart, Search, Menu, User, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
  onSearchChange?: (value: string) => void;
}

export default function Header({ cartItemCount = 0, onCartClick, onSearchChange }: HeaderProps) {
  const [searchValue, setSearchValue] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearchChange?.(value);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-primary" data-testid="icon-logo" />
            <span className="text-xl font-semibold" data-testid="text-brand">GreenMarket</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Button variant="ghost" data-testid="button-browse">Browse</Button>
            <Button variant="ghost" data-testid="button-categories">Categories</Button>
            <Button variant="ghost" data-testid="button-sell">Sell</Button>
            <Button variant="ghost" data-testid="button-about">About</Button>
          </nav>

          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-10"
                value={searchValue}
                onChange={handleSearchChange}
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-account">
              <User className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t" data-testid="menu-mobile">
            <nav className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start" data-testid="button-mobile-browse">Browse</Button>
              <Button variant="ghost" className="justify-start" data-testid="button-mobile-categories">Categories</Button>
              <Button variant="ghost" className="justify-start" data-testid="button-mobile-sell">Sell</Button>
              <Button variant="ghost" className="justify-start" data-testid="button-mobile-about">About</Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
