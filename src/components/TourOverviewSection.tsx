import { Itinerary } from '../types/itinerary';

interface Props {
  data: Itinerary;
  onChange: (data: Itinerary) => void;
}

export default function TourOverviewSection({ data, onChange }: Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Tour Overview</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Trip Title
          </label>
          <input
            type="text"
            value={data.trip_title}
            onChange={(e) => onChange({ ...data, trip_title: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Singapore Itinerary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Traveler Name
          </label>
          <input
            type="text"
            value={data.traveler_name}
            onChange={(e) => onChange({ ...data, traveler_name: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Rahul"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Destination
          </label>
          <input
            type="text"
            value={data.destination}
            onChange={(e) => onChange({ ...data, destination: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Singapore"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Departure From
          </label>
          <input
            type="text"
            value={data.departure_from}
            onChange={(e) => onChange({ ...data, departure_from: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., 123456"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Departure Date
          </label>
          <input
            type="date"
            value={data.departure_date}
            onChange={(e) => onChange({ ...data, departure_date: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Arrival Date
          </label>
          <input
            type="date"
            value={data.arrival_date}
            onChange={(e) => onChange({ ...data, arrival_date: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Total Nights
          </label>
          <input
            type="number"
            value={data.total_nights}
            onChange={(e) => onChange({ ...data, total_nights: parseInt(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Number of Travelers
          </label>
          <input
            type="number"
            value={data.number_of_travelers}
            onChange={(e) => onChange({ ...data, number_of_travelers: parseInt(e.target.value) || 1 })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Total Amount
          </label>
          <input
            type="number"
            value={data.total_amount}
            onChange={(e) => onChange({ ...data, total_amount: parseFloat(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="0"
            step="0.01"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Visa Type
          </label>
          <input
            type="text"
            value={data.visa_type}
            onChange={(e) => onChange({ ...data, visa_type: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., 123456"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Visa Validity
          </label>
          <input
            type="text"
            value={data.visa_validity}
            onChange={(e) => onChange({ ...data, visa_validity: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., 123456"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Visa Processing Date
          </label>
          <input
            type="text"
            value={data.visa_processing_date}
            onChange={(e) => onChange({ ...data, visa_processing_date: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., 123456"
          />
        </div>
      </div>
    </div>
  );
}
