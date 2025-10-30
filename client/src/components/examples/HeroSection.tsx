import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onShopNowClick={() => console.log('Shop now clicked')}
      onLearnMoreClick={() => console.log('Learn more clicked')}
    />
  );
}
