import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedVegetables from '@/components/FeaturedVegetables';
import Story from '@/components/Story';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedVegetables />
      <Story />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
