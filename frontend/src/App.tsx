import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import HowItWorksSection from './components/HowItWorksSection';
import AIRecommendationForm from './components/AIRecommendationForm';
import WhyStyleSenseSection from './components/WhyStyleSenseSection';
import ImpactSection from './components/ImpactSection';
import TechStackSection from './components/TechStackSection';
import FutureScopeSection from './components/FutureScopeSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <AIRecommendationForm />
      <WhyStyleSenseSection />
      <ImpactSection />
      <TechStackSection />
      <FutureScopeSection />
      <Footer />
    </div>
  );
}

export default App;
