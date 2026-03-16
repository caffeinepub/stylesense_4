import { useScrollReveal } from '../hooks/useScrollReveal';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Camera, TrendingUp, Sparkles } from 'lucide-react';

const futureFeatures = [
  {
    title: 'Virtual Try-On',
    description: 'See how outfits look on you before buying with AR-powered virtual fitting rooms.',
    icon: Camera,
    gradient: 'from-pastel-pink to-pastel-blue',
  },
  {
    title: 'Trend Forecasting',
    description: 'Stay ahead of fashion trends with AI-powered predictions and personalized alerts.',
    icon: TrendingUp,
    gradient: 'from-pastel-blue to-pastel-lavender',
  },
  {
    title: 'AI Wardrobe Planner',
    description: 'Organize your closet digitally and get outfit suggestions from what you already own.',
    icon: Sparkles,
    gradient: 'from-pastel-lavender to-pastel-pink',
  },
];

export default function FutureScopeSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 });

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-beige py-32">
      <div className="container mx-auto px-6">
        <div
          className={`mb-20 text-center transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="mb-6 font-serif text-5xl font-light text-charcoal md:text-6xl lg:text-7xl">
            Future Scope
          </h2>
          <p className="mx-auto max-w-2xl text-lg font-light text-soft-black">
            The next evolution of AI-powered fashion
          </p>
        </div>

        <div
          className={`mx-auto max-w-6xl transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        >
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {futureFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-10 shadow-soft transition-all duration-700 hover:-translate-y-2 hover:shadow-luxury">
                      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-700 group-hover:opacity-10`} />
                      
                      <div className="relative z-10 flex h-full flex-col">
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-beige/50 transition-transform duration-500 group-hover:scale-110">
                          <Icon className="h-10 w-10 text-charcoal" />
                        </div>

                        <h3 className="mb-4 font-serif text-2xl font-medium text-charcoal">
                          {feature.title}
                        </h3>
                        <p className="flex-1 font-light leading-relaxed text-soft-black">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
