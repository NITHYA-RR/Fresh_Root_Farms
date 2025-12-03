import { Button } from '@/components/ui/button';
import { Sprout, Users, Award, MapPin } from 'lucide-react';

const Story = () => {
  const values = [
    {
      icon: Sprout,
      title: "Farm Fresh Quality",
      description: "Every vegetable is harvested at peak freshness and delivered within 24 hours of picking."
    },
    {
      icon: Users,
      title: "Family Farmers",
      description: "We partner directly with local family farms who share our commitment to sustainable practices."
    },
    {
      icon: Award,
      title: "Quality Guarantee",
      description: "If you're not completely satisfied with the freshness, we'll replace it or refund you."
    },
    {
      icon: MapPin,
      title: "Local Community",
      description: "Supporting local agriculture and reducing food miles for a healthier planet."
    }
  ];

  return (
    <section id="story" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Story Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                Our Story of 
                <span className="block text-success">Fresh Connections</span>
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  What started as a simple mission to bring farm-fresh vegetables to families has grown 
                  into a community of people who believe food should be fresh, sustainable, and full of love.
                </p>
                <p>
                  Every morning, our partner farmers handpick the finest vegetables, and by evening, 
                  they're on your table. It's not just about convenience – it's about creating genuine 
                  connections between the people who grow your food and the families who enjoy it.
                </p>
                <p className="font-medium text-primary">
                  Because when you know where your food comes from, every meal becomes more meaningful.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-fresh">
                Meet Our Farmers
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Farm Locations
              </Button>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-card rounded-xl p-6 shadow-fresh hover:shadow-fresh-lg transition-fresh animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-hero-gradient rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-3 text-card-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;