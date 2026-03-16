import { Sparkles } from 'lucide-react';

export default function LoadingState() {
  return (
    <div className="glass-card flex min-h-[400px] flex-col items-center justify-center rounded-3xl bg-white/80 p-14 shadow-luxury backdrop-blur-sm">
      <div className="relative mb-8">
        <div className="absolute inset-0 animate-ping rounded-full bg-charcoal/20" />
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-charcoal">
          <Sparkles className="h-12 w-12 animate-pulse text-ivory" />
        </div>
      </div>

      <h3 className="mb-4 font-serif text-3xl font-light text-charcoal">
        Styling your look...
      </h3>
      
      <p className="max-w-md text-center font-light text-soft-black">
        Our AI is analyzing your preferences and creating the perfect outfit combination
      </p>

      <div className="mt-8 flex gap-2">
        <div className="h-2 w-2 animate-bounce rounded-full bg-charcoal" style={{ animationDelay: '0ms' }} />
        <div className="h-2 w-2 animate-bounce rounded-full bg-charcoal" style={{ animationDelay: '150ms' }} />
        <div className="h-2 w-2 animate-bounce rounded-full bg-charcoal" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}
