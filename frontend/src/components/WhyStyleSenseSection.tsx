import { useScrollReveal } from '../hooks/useScrollReveal';

const features = [
  {
    title: 'Generative AI Styling',
    description: 'Advanced algorithms that understand fashion trends, personal preferences, and contextual appropriateness.',
    image: '/assets/generated/feature-ai.dim_400x400.png',
  },
  {
    title: 'Personalized Fashion Sense',
    description: 'Every recommendation is tailored to your unique style DNA, not generic trends.',
    image: '/assets/generated/feature-personalized.dim_400x400.png',
  },
  {
    title: 'Reduced Choice Overload',
    description: 'Cut through the noise with curated selections that match your exact needs.',
    image: '/assets/generated/feature-choice.dim_400x400.png',
  },
];

export default function WhyStyleSenseSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-ivory py-32">
      <div className="container mx-auto px-6">
        <div
          className={`mb-20 text-center transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="mb-6 font-serif text-5xl font-light text-charcoal md:text-6xl lg:text-7xl">
            Why StyleSense
          </h2>
          <p className="mx-auto max-w-2xl text-lg font-light text-soft-black">
            Fashion intelligence that adapts to you
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative overflow-hidden rounded-3xl bg-white p-10 shadow-soft transition-all duration-700 hover:-translate-y-2 hover:shadow-luxury ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pastel-pink/0 to-pastel-blue/0 transition-all duration-700 group-hover:from-pastel-pink/10 group-hover:to-pastel-blue/10" />
              
              <div className="relative z-10">
                <div className="mb-8 overflow-hidden rounded-2xl">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <h3 className="mb-4 font-serif text-2xl font-medium text-charcoal">
                  {feature.title}
                </h3>
                <p className="font-light leading-relaxed text-soft-black">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
