import { Button } from '@/components/ui/button';
import { ArrowRight, Leaf, Heart, Shield } from 'lucide-react';
import heroImage from '@/assets/hero-vegetables.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Fresh vegetables arrangement" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-hero mb-6 font-display">
            Fresh Vegetables,
            <span className="block bg-accent-gradient bg-clip-text text-transparent">
              Fresh Connections
            </span>
          </h1>
          
          <p className="text-subhero mb-8 max-w-2xl mx-auto">
            Experience the joy of farm-fresh vegetables delivered with love. 
            Every bite tells a story of care, sustainability, and the pure taste of nature.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="btn-accent text-lg px-8 py-4 group">
              Shop Fresh Now
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="text-white border-white/30 hover:bg-white/10 text-lg px-8 py-4"
            >
              Our Story
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="flex flex-col items-center space-y-2 animate-scale-in">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <Leaf className="w-6 h-6 text-success-light" />
              </div>
              <span className="font-medium">100% Organic</span>
              <span className="text-sm text-white/80">Certified fresh & natural</span>
            </div>
            
            <div className="flex flex-col items-center space-y-2 animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <Heart className="w-6 h-6 text-accent-light" />
              </div>
              <span className="font-medium">Made with Love</span>
              <span className="text-sm text-white/80">Personal care in every order</span>
            </div>
            
            <div className="flex flex-col items-center space-y-2 animate-scale-in" style={{ animationDelay: '0.4s' }}>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <Shield className="w-6 h-6 text-primary-light" />
              </div>
              <span className="font-medium">Quality Promise</span>
              <span className="text-sm text-white/80">Fresh guarantee or refund</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;