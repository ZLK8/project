import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TodayPredictions from './components/TodayPredictions';
import PerformanceStats from './components/PerformanceStats';
import Testimonials from './components/Testimonials';
import MatchSchedule from './components/MatchSchedule';
import VIPSection from './components/VIPSection';
import BookmakerRecommendations from './components/BookmakerRecommendations';
import AutomationPanel from './components/AutomationPanel';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

function App() {
  const [showAutomation, setShowAutomation] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />

        <div className="bg-green-600 py-3">
          <div className="container mx-auto px-4">
            <button
              onClick={() => setShowAutomation(!showAutomation)}
              className="mx-auto block bg-yellow-500 hover:bg-yellow-600 text-green-900 px-6 py-2 rounded-lg font-bold transition-all duration-300 shadow-md"
            >
              {showAutomation ? 'Hide Automation Panel' : 'Show Automation Panel'}
            </button>
          </div>
        </div>

        {showAutomation && <AutomationPanel />}

        <TodayPredictions />
        <PerformanceStats />
        <Testimonials />
        <MatchSchedule />
        <VIPSection />
        <BookmakerRecommendations />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
