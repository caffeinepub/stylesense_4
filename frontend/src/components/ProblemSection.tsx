import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProblemSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 });

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden bg-ivory py-32">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Text Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
            }`}
          >
            <h2 className="font-serif text-6xl font-light leading-tight text-charcoal md:text-7xl lg:text-8xl">
              Too many choices.
              <br />
              <span className="font-medium">Too little confidence.</span>
            </h2>
          </div>

          {/* Visual */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}
          >
            <div className="relative">
              <img
                src="/assets/generated/problem-visual.dim_800x600.png"
                alt="Fashion choice overload"
                className="w-full rounded-2xl shadow-soft"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-charcoal/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
