import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Plus, Heart, ArrowRight } from 'lucide-react';
import tomatoesImage from '@/assets/tomatoes.jpg';
import lettuceImage from '@/assets/lettuce.jpg';
import carrotsImage from '@/assets/carrots.jpg';
import broccoliImage from '@/assets/broccoli.jpg';

const FeaturedVegetables = () => {
  const vegetables = [
    {
      id: 1,
      name: 'Vine-Ripened Tomatoes',
      description: 'Sweet, juicy tomatoes ripened naturally on the vine for maximum flavor.',
      price: '$4.99',
      originalPrice: '$5.99',
      image: tomatoesImage,
      rating: 4.9,
      reviews: 127,
      badges: ['Organic', 'Local']
    },
    {
      id: 2,
      name: 'Crispy Lettuce Hearts',
      description: 'Fresh, crisp lettuce hearts perfect for salads and sandwiches.',
      price: '$3.49',
      image: lettuceImage,
      rating: 4.8,
      reviews: 89,
      badges: ['Hydroponic', 'Fresh Pick']
    },
    {
      id: 3,
      name: 'Rainbow Carrots',
      description: 'Colorful heritage carrots with incredible sweetness and crunch.',
      price: '$3.99',
      image: carrotsImage,
      rating: 4.9,
      reviews: 156,
      badges: ['Heritage', 'Sweet']
    },
    {
      id: 4,
      name: 'Premium Broccoli Crowns',
      description: 'Fresh, nutrient-packed broccoli crowns harvested at peak freshness.',
      price: '$4.49',
      image: broccoliImage,
      rating: 4.7,
      reviews: 93,
      badges: ['Superfood', 'Fresh']
    }
  ];

  return (
    <section id="vegetables" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">
            Fresh from the Farm
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Handpicked vegetables that tell a story of care, quality, and the pure taste of nature.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {vegetables.map((vegetable, index) => (
            <div
              key={vegetable.id}
              className="vegetable-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative mb-4 overflow-hidden rounded-lg">
                <img 
                  src={vegetable.image}
                  alt={vegetable.name}
                  className="vegetable-image w-full h-48 object-cover"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                  {vegetable.badges.map((badge) => (
                    <Badge key={badge} variant="secondary" className="text-xs bg-white/90 text-primary">
                      {badge}
                    </Badge>
                  ))}
                </div>
                
                {/* Favorite Button */}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-fresh">
                  <Heart className="w-4 h-4 text-muted-foreground hover:text-accent" />
                </button>
                
                {/* Quick Add Button */}
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-fresh">
                  <Button size="sm" className="btn-fresh rounded-full w-10 h-10 p-0">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                {/* Rating */}
                <div className="flex items-center space-x-2 text-sm">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-medium">{vegetable.rating}</span>
                  </div>
                  <span className="text-muted-foreground">({vegetable.reviews} reviews)</span>
                </div>

                {/* Title */}
                <h3 className="font-display font-semibold text-lg text-card-foreground">
                  {vegetable.name}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {vegetable.description}
                </p>

                {/* Price */}
                <div className="flex items-center space-x-2">
                  <span className="text-xl font-bold text-primary">{vegetable.price}</span>
                  {vegetable.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {vegetable.originalPrice}
                    </span>
                  )}
                  <span className="text-sm text-success font-medium">per lb</span>
                </div>

                {/* Add to Cart Button */}
                <Button className="w-full btn-fresh group">
                  Add to Cart
                  <Plus className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="btn-accent border-accent text-accent hover:bg-accent hover:text-accent-foreground">
            View All Vegetables
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedVegetables;