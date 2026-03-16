import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import LoadingState from './LoadingState';
import OutfitResults from './OutfitResults';

const occasions = [
  'Casual Coffee Date',
  'Office Meeting',
  'Dinner Party',
  'Wedding',
  'Job Interview',
  'Weekend Brunch',
  'Night Out',
  'Beach Day',
  'Formal Event',
  'Gym/Workout',
];

const styles = [
  { id: 'minimal', label: 'Minimal' },
  { id: 'trendy', label: 'Trendy' },
  { id: 'ethnic', label: 'Ethnic' },
  { id: 'streetwear', label: 'Streetwear' },
];

const colorMoods = [
  { value: 'neutral', label: 'Neutral & Calm', colors: ['#F5F5F0', '#E8E4D9', '#D4CFC0'] },
  { value: 'bold', label: 'Bold & Vibrant', colors: ['#FF6B6B', '#4ECDC4', '#FFE66D'] },
  { value: 'dark', label: 'Dark & Sophisticated', colors: ['#2C2C2C', '#1A1A1A', '#3D3D3D'] },
  { value: 'pastel', label: 'Soft & Pastel', colors: ['#FFB3BA', '#BAFFC9', '#BAE1FF'] },
];

export default function AIRecommendationForm() {
  const [occasion, setOccasion] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [colorMood, setColorMood] = useState('neutral');
  const [budget, setBudget] = useState([50]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!occasion || !selectedStyle) {
      return;
    }

    setIsLoading(true);
    setShowResults(false);

    // Simulate AI processing
    setTimeout(() => {
      setIsLoading(false);
      setShowResults(true);
    }, 3000);
  };

  return (
    <section id="ai-recommendation-form" className="relative w-full overflow-hidden bg-beige py-32">
      <div className="container mx-auto max-w-4xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-6 font-serif text-5xl font-light text-charcoal md:text-6xl lg:text-7xl">
            Discover Your Look
          </h2>
          <p className="mx-auto max-w-2xl text-lg font-light text-soft-black">
            Answer a few questions and let our AI create the perfect outfit for you
          </p>
        </div>

        {!isLoading && !showResults && (
          <form onSubmit={handleSubmit} className="glass-card space-y-10 rounded-3xl bg-white/80 p-10 shadow-luxury backdrop-blur-sm md:p-14">
            {/* Occasion Selector */}
            <div className="space-y-4">
              <Label htmlFor="occasion" className="text-lg font-light text-charcoal">
                What's the occasion?
              </Label>
              <Select value={occasion} onValueChange={setOccasion}>
                <SelectTrigger id="occasion" className="h-14 rounded-xl border-charcoal/20 bg-white text-base">
                  <SelectValue placeholder="Select an occasion" />
                </SelectTrigger>
                <SelectContent>
                  {occasions.map((occ) => (
                    <SelectItem key={occ} value={occ} className="text-base">
                      {occ}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Style Selector */}
            <div className="space-y-4">
              <Label className="text-lg font-light text-charcoal">
                Choose your style vibe
              </Label>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {styles.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setSelectedStyle(style.id)}
                    className={`rounded-xl border-2 px-6 py-4 text-base font-light transition-all duration-300 ${
                      selectedStyle === style.id
                        ? 'border-charcoal bg-charcoal text-ivory shadow-md'
                        : 'border-charcoal/20 bg-white text-charcoal hover:border-charcoal/40 hover:shadow-sm'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Mood Picker */}
            <div className="space-y-4">
              <Label className="text-lg font-light text-charcoal">
                What's your color mood?
              </Label>
              <div className="grid gap-4 md:grid-cols-2">
                {colorMoods.map((mood) => (
                  <button
                    key={mood.value}
                    type="button"
                    onClick={() => setColorMood(mood.value)}
                    className={`group rounded-xl border-2 p-6 text-left transition-all duration-300 ${
                      colorMood === mood.value
                        ? 'border-charcoal bg-white shadow-md'
                        : 'border-charcoal/20 bg-white hover:border-charcoal/40 hover:shadow-sm'
                    }`}
                  >
                    <div className="mb-3 flex gap-2">
                      {mood.colors.map((color, idx) => (
                        <div
                          key={idx}
                          className="h-8 w-8 rounded-full transition-transform duration-300 group-hover:scale-110"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <p className="font-light text-charcoal">{mood.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Slider */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-lg font-light text-charcoal">
                  Budget per item
                </Label>
                <span className="text-xl font-medium text-charcoal">${budget[0]}</span>
              </div>
              <Slider
                value={budget}
                onValueChange={setBudget}
                min={20}
                max={500}
                step={10}
                className="py-4"
              />
              <div className="flex justify-between text-sm font-light text-soft-black">
                <span>$20</span>
                <span>$500</span>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              disabled={!occasion || !selectedStyle}
              className="w-full bg-charcoal py-7 text-lg font-light tracking-wide text-ivory transition-all duration-300 hover:bg-soft-black hover:shadow-luxury disabled:opacity-50"
            >
              Generate My Outfit
            </Button>
          </form>
        )}

        {isLoading && <LoadingState />}

        {showResults && (
          <OutfitResults
            occasion={occasion}
            style={selectedStyle}
            colorMood={colorMood}
            budget={budget[0]}
            onReset={() => {
              setShowResults(false);
              setOccasion('');
              setSelectedStyle('');
              setColorMood('neutral');
              setBudget([50]);
            }}
          />
        )}
      </div>
    </section>
  );
}
