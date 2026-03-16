import { useScrollReveal } from '../hooks/useScrollReveal';
import { Sparkles } from 'lucide-react';

export default function SolutionSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 });

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden bg-beige py-32">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Visual */}
          <div
            className={`order-2 transition-all duration-1000 lg:order-1 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
            }`}
          >
            <div className="relative">
              <img
                src="/assets/generated/solution-visual.dim_1200x800.png"
                alt="AI-powered fashion solution"
                className="w-full rounded-2xl shadow-soft"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pastel-pink/20 to-pastel-blue/20" />
            </div>
          </div>

          {/* Text Content */}
          <div
            className={`order-1 space-y-8 lg:order-2 transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/60 px-6 py-3 backdrop-blur-sm">
              <Sparkles className="h-5 w-5 text-charcoal" />
              <span className="text-sm font-medium tracking-wide text-charcoal">THE SOLUTION</span>
            </div>

            <h2 className="font-serif text-5xl font-light leading-tight text-charcoal md:text-6xl lg:text-7xl">
              StyleSense
            </h2>

            <div className="space-y-6 text-lg font-light leading-relaxed text-soft-black">
              <p>
                Our generative AI doesn't just recommend clothes—it understands the nuances of your personal style, the context of your occasion, and the confidence you want to project.
              </p>
              <p>
                By analyzing your preferences, mood, and the event you're dressing for, StyleSense creates personalized outfit combinations that feel authentically you.
              </p>
              <p className="font-medium">
                Fashion that adapts to you, not the other way around.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
