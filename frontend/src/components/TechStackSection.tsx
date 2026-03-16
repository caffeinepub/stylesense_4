import { useScrollReveal } from '../hooks/useScrollReveal';
import { SiReact, SiTypescript, SiTailwindcss } from 'react-icons/si';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const technologies = [
  {
    name: 'React',
    icon: SiReact,
    description: 'Modern UI library for building interactive interfaces',
    color: '#61DAFB',
  },
  {
    name: 'TypeScript',
    icon: SiTypescript,
    description: 'Type-safe development for robust applications',
    color: '#3178C6',
  },
  {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    description: 'Utility-first CSS for rapid UI development',
    color: '#06B6D4',
  },
  {
    name: 'Motoko',
    icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
        <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
      </svg>
    ),
    description: 'Smart contract language for Internet Computer',
    color: '#29ABE2',
  },
  {
    name: 'Internet Computer',
    icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v12M6 12h12" stroke="white" strokeWidth="2" />
      </svg>
    ),
    description: 'Decentralized cloud platform for web3 applications',
    color: '#3B00B9',
  },
];

export default function TechStackSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 });

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-ivory py-32">
      <div className="container mx-auto px-6">
        <div
          className={`mb-20 text-center transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="mb-6 font-serif text-5xl font-light text-charcoal md:text-6xl lg:text-7xl">
            Technology Stack
          </h2>
          <p className="mx-auto max-w-2xl text-lg font-light text-soft-black">
            Built with cutting-edge technologies for performance and scalability
          </p>
        </div>

        <TooltipProvider>
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
            {technologies.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <Tooltip key={tech.name}>
                  <TooltipTrigger asChild>
                    <div
                      className={`group flex flex-col items-center gap-4 rounded-2xl bg-white p-8 shadow-soft transition-all duration-700 hover:-translate-y-2 hover:shadow-luxury ${
                        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                      }`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <div
                        className="flex h-16 w-16 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110"
                        style={{ color: tech.color }}
                      >
                        <Icon className="h-12 w-12" />
                      </div>
                      <p className="text-center text-sm font-light text-charcoal">
                        {tech.name}
                      </p>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs rounded-xl bg-charcoal p-4 text-ivory">
                    <p className="font-light">{tech.description}</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </TooltipProvider>
      </div>
    </section>
  );
}
