import { useState } from 'react';
import { Plus, Eye } from 'lucide-react';
import { FullItinerary, ItineraryDay } from '../types/itinerary';
import TourOverviewSection from './TourOverviewSection';
import DaySection from './DaySection';
import FlightSection from './FlightSection';
import HotelSection from './HotelSection';
import PaymentSection from './PaymentSection';
import InclusionsSection from './InclusionsSection';
import ExclusionsSection from './ExclusionsSection';
import NotesSection from './NotesSection';
import ActivitiesSection from './ActivitiesSection';

interface Props {
  onPreview: (data: FullItinerary) => void;
}

export default function ItineraryForm({ onPreview }: Props) {
  const [tourOverview, setTourOverview] = useState({
    trip_title: '',
    traveler_name: '',
    destination: '',
    total_days: 1,
    total_nights: 0,
    departure_from: '',
    departure_date: '',
    arrival_date: '',
    number_of_travelers: 1,
    total_amount: 0,
    tcs_collected: false,
    visa_type: '',
    visa_validity: '',
    visa_processing_date: '',
  });

  const [days, setDays] = useState<ItineraryDay[]>([
    {
      day_number: 1,
      date: '',
      title: '',
      description: '',
      image_url: '',
      morning_activities: [],
      afternoon_activities: [],
      evening_activities: [],
    },
  ]);

  const [flights, setFlights] = useState([
    { flight_date: '', airline: '', flight_number: '', route: '' },
  ]);

  const [hotels, setHotels] = useState([
    { city: '', hotel_name: '', check_in: '', check_out: '', nights: 1 },
  ]);

  const [installments, setInstallments] = useState([
    { installment_number: 1, amount: 0, due_date: '' },
  ]);

  const [inclusions, setInclusions] = useState([
    { category: '', count: 0, details: '', status: '' },
  ]);

  const [exclusions, setExclusions] = useState([{ item: '' }]);

  const [notes, setNotes] = useState([{ point: '', details: '' }]);

  const [activities, setActivities] = useState([
    { city: '', activity: '', type: '', time_required: '' },
  ]);

  const addDay = () => {
    setDays([
      ...days,
      {
        day_number: days.length + 1,
        date: '',
        title: '',
        description: '',
        image_url: '',
        morning_activities: [],
        afternoon_activities: [],
        evening_activities: [],
      },
    ]);
    setTourOverview({ ...tourOverview, total_days: days.length + 1 });
  };

  const removeDay = (index: number) => {
    if (days.length > 1) {
      const newDays = days.filter((_, i) => i !== index);
      setDays(newDays.map((day, i) => ({ ...day, day_number: i + 1 })));
      setTourOverview({ ...tourOverview, total_days: newDays.length });
    }
  };

  const handlePreview = () => {
    const fullItinerary: FullItinerary = {
      itinerary: tourOverview,
      days,
      flights,
      hotels,
      installments,
      inclusions,
      exclusions,
      notes,
      activities,
    };
    onPreview(fullItinerary);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Create New Itinerary</h2>

        <TourOverviewSection data={tourOverview} onChange={setTourOverview} />

        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Daily Itinerary</h3>
            <button
              onClick={addDay}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Day
            </button>
          </div>

          <div className="space-y-4">
            {days.map((day, index) => (
              <DaySection
                key={index}
                day={day}
                index={index}
                onChange={(updatedDay) => {
                  const newDays = [...days];
                  newDays[index] = updatedDay;
                  setDays(newDays);
                }}
                onRemove={() => removeDay(index)}
                canRemove={days.length > 1}
              />
            ))}
          </div>
        </div>

        <FlightSection flights={flights} onChange={setFlights} />

        <HotelSection hotels={hotels} onChange={setHotels} />

        <PaymentSection
          installments={installments}
          onChange={setInstallments}
          totalAmount={tourOverview.total_amount}
          tcsCollected={tourOverview.tcs_collected}
          onTcsChange={(value) => setTourOverview({ ...tourOverview, tcs_collected: value })}
        />

        <ActivitiesSection activities={activities} onChange={setActivities} />

        <InclusionsSection inclusions={inclusions} onChange={setInclusions} />

        <ExclusionsSection exclusions={exclusions} onChange={setExclusions} />

        <NotesSection notes={notes} onChange={setNotes} />

        <div className="mt-8 flex justify-end">
          <button
            onClick={handlePreview}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg hover:from-blue-700 hover:to-violet-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Eye className="w-5 h-5" />
            Preview & Generate PDF
          </button>
        </div>
      </div>
    </div>
  );
}
