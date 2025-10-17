import { Plus, Trash2 } from 'lucide-react';
import { Hotel } from '../types/itinerary';

interface Props {
  hotels: Hotel[];
  onChange: (hotels: Hotel[]) => void;
}

export default function HotelSection({ hotels, onChange }: Props) {
  const addHotel = () => {
    onChange([...hotels, { city: '', hotel_name: '', check_in: '', check_out: '', nights: 1 }]);
  };

  const updateHotel = (index: number, field: keyof Hotel, value: string | number) => {
    const newHotels = [...hotels];
    newHotels[index] = { ...newHotels[index], [field]: value };
    onChange(newHotels);
  };

  const removeHotel = (index: number) => {
    onChange(hotels.filter((_, i) => i !== index));
  };

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Hotel Bookings</h3>
        <button
          onClick={addHotel}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Hotel
        </button>
      </div>

      <div className="space-y-4">
        {hotels.map((hotel, index) => (
          <div key={index} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-slate-900">Hotel {index + 1}</h4>
              {hotels.length > 1 && (
                <button
                  onClick={() => removeHotel(index)}
                  className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                <input
                  type="text"
                  value={hotel.city}
                  onChange={(e) => updateHotel(index, 'city', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Singapore"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Hotel Name</label>
                <input
                  type="text"
                  value={hotel.hotel_name}
                  onChange={(e) => updateHotel(index, 'hotel_name', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Super Townhouse Oak"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Check In</label>
                <input
                  type="date"
                  value={hotel.check_in}
                  onChange={(e) => updateHotel(index, 'check_in', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Check Out</label>
                <input
                  type="date"
                  value={hotel.check_out}
                  onChange={(e) => updateHotel(index, 'check_out', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Number of Nights</label>
                <input
                  type="number"
                  value={hotel.nights}
                  onChange={(e) => updateHotel(index, 'nights', parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
