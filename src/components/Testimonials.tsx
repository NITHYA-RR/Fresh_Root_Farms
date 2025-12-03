import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "Denver, CO",
      rating: 5,
      text: "The quality is incredible! Every vegetable arrives perfectly fresh, and you can actually taste the difference. My family has never eaten healthier.",
      avatar: "SJ"
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "Austin, TX",
      rating: 5,
      text: "I love knowing exactly where my food comes from. The connection to the farmers makes every meal more meaningful. Highly recommend!",
      avatar: "MC"
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      location: "Portland, OR",
      rating: 5,
      text: "As a busy mom, FreshHeart has been a game-changer. Fresh, organic vegetables delivered right to my door. The kids even ask for more veggies!",
      avatar: "ER"
    }
  ];

  return (
    <section id ="seasonal" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">
            Stories from Our Community
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real families sharing their fresh vegetable journey with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-xl p-8 shadow-fresh hover:shadow-fresh-lg transition-fresh animate-fade-in relative"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <Quote className="w-4 h-4 text-accent-foreground" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-card-foreground leading-relaxed mb-6 font-medium">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-hero-gradient rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <div className="font-display font-semibold text-card-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;