import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Shield, FlaskConical } from "lucide-react";
import heroImage from "@assets/generated_images/Wellness_apothecary_hero_background_61cf11f2.png";

interface HeroSectionProps {
  onShopNowClick?: () => void;
  onLearnMoreClick?: () => void;
}

export default function HeroSection({ onShopNowClick, onLearnMoreClick }: HeroSectionProps) {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 z-10" />
      <img 
        src={heroImage} 
        alt="Premium wellness environment" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      <div className="relative z-20 h-full flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6" data-testid="text-hero-title">
            Premium Cannabis
            <br />
            <span className="text-primary-foreground">From Trusted Sellers</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Discover lab-tested, high-quality cannabis products from licensed dispensaries. 
            Safe, secure, and delivered with care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="text-lg px-8 bg-primary/90 backdrop-blur hover:bg-primary border border-primary-border"
              onClick={onShopNowClick}
              data-testid="button-shop-now"
            >
              Shop Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 bg-background/10 backdrop-blur text-white border-white/30 hover:bg-background/20"
              onClick={onLearnMoreClick}
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 justify-center text-white/90">
            <div className="flex items-center gap-2" data-testid="trust-licensed">
              <CheckCircle className="h-5 w-5 text-primary-foreground" />
              <span className="text-sm">Licensed Dispensaries</span>
            </div>
            <div className="flex items-center gap-2" data-testid="trust-lab-tested">
              <FlaskConical className="h-5 w-5 text-primary-foreground" />
              <span className="text-sm">Lab Tested</span>
            </div>
            <div className="flex items-center gap-2" data-testid="trust-secure">
              <Shield className="h-5 w-5 text-primary-foreground" />
              <span className="text-sm">Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
