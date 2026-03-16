import { Button } from '@/components/ui/button';
import { Sparkles, RefreshCw } from 'lucide-react';

interface OutfitResultsProps {
  occasion: string;
  style: string;
  colorMood: string;
  budget: number;
  onReset: () => void;
}

export default function OutfitResults({ occasion, style, colorMood, budget, onReset }: OutfitResultsProps) {
  const styleLabels: Record<string, string> = {
    minimal: 'Minimal',
    trendy: 'Trendy',
    ethnic: 'Ethnic',
    streetwear: 'Streetwear',
  };

  return (
    <div className="glass-card space-y-8 rounded-3xl bg-white/80 p-10 shadow-luxury backdrop-blur-sm md:p-14">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Sparkles className="h-6 w-6 text-charcoal" />
          <h3 className="font-serif text-3xl font-light text-charcoal">Your Personalized Look</h3>
        </div>
        <Button
          onClick={onReset}
          variant="outline"
          size="sm"
          className="gap-2 rounded-xl border-charcoal/20 hover:border-charcoal"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Outfit Image */}
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src="/assets/generated/outfit-sample.dim_600x800.png"
            alt="AI-generated outfit"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
        </div>

        {/* Stylist Explanation */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <p className="mb-1 text-sm font-medium uppercase tracking-wide text-soft-black/60">
                Occasion
              </p>
              <p className="text-xl font-light text-charcoal">{occasion}</p>
            </div>

            <div>
              <p className="mb-1 text-sm font-medium uppercase tracking-wide text-soft-black/60">
                Style Vibe
              </p>
              <p className="text-xl font-light text-charcoal">{styleLabels[style]}</p>
            </div>

            <div>
              <p className="mb-1 text-sm font-medium uppercase tracking-wide text-soft-black/60">
                Color Mood
              </p>
              <p className="text-xl font-light capitalize text-charcoal">{colorMood}</p>
            </div>

            <div>
              <p className="mb-1 text-sm font-medium uppercase tracking-wide text-soft-black/60">
                Budget Range
              </p>
              <p className="text-xl font-light text-charcoal">Up to ${budget} per item</p>
            </div>
          </div>

          <div className="border-t border-charcoal/10 pt-6">
            <h4 className="mb-4 font-serif text-2xl font-light text-charcoal">
              Stylist's Note
            </h4>
            <div className="space-y-4 text-base font-light leading-relaxed text-soft-black">
              <p>
                For your <span className="font-medium">{occasion.toLowerCase()}</span>, we've curated a {styleLabels[style].toLowerCase()} ensemble that perfectly balances sophistication with your personal aesthetic.
              </p>
              <p>
                The {colorMood} color palette creates a harmonious look that's both confident and approachable. Each piece has been selected to complement your style preferences while staying within your ${budget} budget.
              </p>
              <p className="font-medium text-charcoal">
                This outfit captures your essence—wear it with confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
