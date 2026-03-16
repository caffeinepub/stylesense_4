import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const scrollToForm = () => {
    const formSection = document.getElementById('ai-recommendation-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.png"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/40 via-ivory/60 to-ivory" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="hero-headline mb-6 max-w-5xl font-serif text-5xl font-light leading-tight tracking-tight text-charcoal md:text-7xl lg:text-8xl">
          Your Style Isn't Random.
          <br />
          <span className="font-medium">Our AI Knows Why.</span>
        </h1>
        
        <p className="hero-subheadline mb-12 max-w-2xl text-lg font-light text-soft-black md:text-xl lg:text-2xl">
          A generative AI stylist that understands your occasion, mood, and personality.
        </p>

        <Button
          onClick={scrollToForm}
          size="lg"
          className="cta-button group relative overflow-hidden bg-charcoal px-12 py-7 text-lg font-light tracking-wide text-ivory transition-all duration-500 hover:bg-soft-black hover:shadow-luxury"
        >
          <span className="relative z-10">Style Me with AI</span>
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        </Button>

        <div className="absolute bottom-12 animate-bounce">
          <ArrowDown className="h-8 w-8 text-charcoal/40" />
        </div>
      </div>
    </section>
  );
}
