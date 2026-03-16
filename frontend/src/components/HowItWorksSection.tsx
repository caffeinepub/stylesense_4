import { useScrollReveal } from '../hooks/useScrollReveal';

const steps = [
  {
    title: 'Choose Occasion',
    description: 'Tell us where you\'re going—from casual coffee to black-tie events.',
    image: '/assets/generated/icon-occasion.dim_256x256.png',
  },
  {
    title: 'Pick Your Style',
    description: 'Select your aesthetic—minimal, trendy, ethnic, or streetwear.',
    image: '/assets/generated/icon-style.dim_256x256.png',
  },
  {
    title: 'AI Creates the Outfit',
    description: 'Our AI generates a personalized look tailored just for you.',
    image: '/assets/generated/icon-ai-outfit.dim_256x256.png',
  },
];

export default function HowItWorksSection() {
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
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg font-light text-soft-black">
            Three simple steps to discover your perfect outfit
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className={`group relative overflow-hidden rounded-3xl bg-white p-10 shadow-soft transition-all duration-700 hover:-translate-y-2 hover:shadow-luxury ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pastel-pink/0 to-pastel-blue/0 transition-all duration-700 group-hover:from-pastel-pink/10 group-hover:to-pastel-blue/10" />
              
              <div className="relative z-10">
                <div className="mb-8 flex h-32 w-32 items-center justify-center rounded-2xl bg-beige/50 transition-transform duration-500 group-hover:scale-110">
                  <img src={step.image} alt={step.title} className="h-20 w-20 object-contain" />
                </div>

                <h3 className="mb-4 font-serif text-2xl font-medium text-charcoal">
                  {step.title}
                </h3>
                <p className="font-light leading-relaxed text-soft-black">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
