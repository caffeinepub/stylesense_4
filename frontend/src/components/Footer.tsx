import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' ? window.location.hostname : 'stylesense-app';

  return (
    <footer className="relative w-full overflow-hidden bg-charcoal py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="mb-2 font-serif text-3xl font-light text-ivory">
              StyleSense
            </h3>
            <p className="font-light text-ivory/60">
              AI-Powered Fashion Recommendations
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 text-center">
            <p className="flex items-center gap-2 text-sm font-light text-ivory/80">
              © {currentYear} StyleSense. All rights reserved.
            </p>
            <p className="flex items-center gap-2 text-sm font-light text-ivory/60">
              Built with <Heart className="h-4 w-4 fill-current text-pastel-pink" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appIdentifier)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ivory transition-colors hover:text-pastel-blue"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
