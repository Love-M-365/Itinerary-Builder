import { Plus, Trash2 } from 'lucide-react';
import { Flight } from '../types/itinerary';

interface Props {
  flights: Flight[];
  onChange: (flights: Flight[]) => void;
}

export default function FlightSection({ flights, onChange }: Props) {
  const addFlight = () => {
    onChange([...flights, { flight_date: '', airline: '', flight_number: '', route: '' }]);
  };

  const updateFlight = (index: number, field: keyof Flight, value: string) => {
    const newFlights = [...flights];
    newFlights[index] = { ...newFlights[index], [field]: value };
    onChange(newFlights);
  };

  const removeFlight = (index: number) => {
    onChange(flights.filter((_, i) => i !== index));
  };

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Flight Details</h3>
        <button
          onClick={addFlight}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Flight
        </button>
      </div>

      <div className="space-y-4">
        {flights.map((flight, index) => (
          <div key={index} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-slate-900">Flight {index + 1}</h4>
              {flights.length > 1 && (
                <button
                  onClick={() => removeFlight(index)}
                  className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input
                  type="text"
                  value={flight.flight_date}
                  onChange={(e) => updateFlight(index, 'flight_date', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Thu 10 Jan'24"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Airline</label>
                <input
                  type="text"
                  value={flight.airline}
                  onChange={(e) => updateFlight(index, 'airline', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Air India"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Flight Number</label>
                <input
                  type="text"
                  value={flight.flight_number}
                  onChange={(e) => updateFlight(index, 'flight_number', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., AX-123"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Route</label>
                <input
                  type="text"
                  value={flight.route}
                  onChange={(e) => updateFlight(index, 'route', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., From Delhi (DEL) To Singapore (SIN)"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
