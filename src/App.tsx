import { useState } from 'react';
import { Plane } from 'lucide-react';
import ItineraryForm from './components/ItineraryForm';
import ItineraryPreview from './components/ItineraryPreview';
import { FullItinerary } from './types/itinerary';

function App() {
  const [currentView, setCurrentView] = useState<'form' | 'preview'>('form');
  const [itineraryData, setItineraryData] = useState<FullItinerary | null>(null);

  const handlePreview = (data: FullItinerary) => {
    setItineraryData(data);
    setCurrentView('preview');
  };

  const handleBack = () => {
    setCurrentView('form');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-violet-600 p-2 rounded-lg">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">PLAN.PACK.GO!</h1>
              <p className="text-sm text-slate-600">Professional Itinerary Builder</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'form' ? (
          <ItineraryForm onPreview={handlePreview} />
        ) : (
          <ItineraryPreview data={itineraryData!} onBack={handleBack} />
        )}
      </main>
    </div>
  );
}

export default App;
