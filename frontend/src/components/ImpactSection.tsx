import { useScrollReveal } from '../hooks/useScrollReveal';
import { TrendingUp, Heart, Leaf } from 'lucide-react';

const impacts = [
  {
    icon: TrendingUp,
    title: 'Better Shopping Decisions',
    description: 'Make informed choices backed by AI insights, reducing buyer\'s remorse and wardrobe waste.'
  },
  {
    icon: Heart,
    title: 'Confidence in Fashion Choices',
    description: 'Step out knowing your outfit is perfectly suited to the occasion and your personal style.'
  },
  {
    icon: Leaf,
    title: 'Sustainable Styling Habits',
    description: 'Build a versatile wardrobe with pieces you\'ll actually wear, reducing fast fashion consumption.'
  }
];

export default function ImpactSection() {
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
            Business & Social Impact
          </h2>
        </div>

        <div className="mx-auto max-w-5xl space-y-16">
          {impacts.map((impact, index) => {
            const Icon = impact.icon;
            return (
              <div
                key={impact.title}
                className={`flex flex-col items-center gap-8 text-center transition-all duration-1000 md:flex-row md:text-left ${
                  isVisible ? 'translate-x-0 opacity-100' : index % 2 === 0 ? '-translate-x-20 opacity-0' : 'translate-x-20 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white shadow-soft">
                  <Icon className="h-12 w-12 text-charcoal" />
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className="font-serif text-3xl font-light text-charcoal md:text-4xl">
                    {impact.title}
                  </h3>
                  <p className="text-lg font-light leading-relaxed text-soft-black">
                    {impact.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
