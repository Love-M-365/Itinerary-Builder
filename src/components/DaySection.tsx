import { Trash2, Plus, X } from 'lucide-react';
import { ItineraryDay } from '../types/itinerary';

interface Props {
  day: ItineraryDay;
  index: number;
  onChange: (day: ItineraryDay) => void;
  onRemove: () => void;
  canRemove: boolean;
}

export default function DaySection({ day, index, onChange, onRemove, canRemove }: Props) {
  const addActivity = (period: 'morning' | 'afternoon' | 'evening') => {
    const activities = [...day[`${period}_activities`], ''];
    onChange({ ...day, [`${period}_activities`]: activities });
  };

  const updateActivity = (period: 'morning' | 'afternoon' | 'evening', activityIndex: number, value: string) => {
    const activities = [...day[`${period}_activities`]];
    activities[activityIndex] = value;
    onChange({ ...day, [`${period}_activities`]: activities });
  };

  const removeActivity = (period: 'morning' | 'afternoon' | 'evening', activityIndex: number) => {
    const activities = day[`${period}_activities`].filter((_, i) => i !== activityIndex);
    onChange({ ...day, [`${period}_activities`]: activities });
  };

  return (
    <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-semibold text-slate-900">Day {day.day_number}</h4>
        {canRemove && (
          <button
            onClick={onRemove}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
          <input
            type="date"
            value={day.date}
            onChange={(e) => onChange({ ...day, date: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
          <input
            type="text"
            value={day.title}
            onChange={(e) => onChange({ ...day, title: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Arrival in Singapore & City Exploration"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <textarea
            value={day.description}
            onChange={(e) => onChange({ ...day, description: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={2}
            placeholder="Brief description of the day"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
          <input
            type="text"
            value={day.image_url}
            onChange={(e) => onChange({ ...day, image_url: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-2">Morning Activities</label>
          <div className="space-y-2">
            {day.morning_activities.map((activity, actIndex) => (
              <div key={actIndex} className="flex gap-2">
                <input
                  type="text"
                  value={activity}
                  onChange={(e) => updateActivity('morning', actIndex, e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Activity description"
                />
                <button
                  onClick={() => removeActivity('morning', actIndex)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              onClick={() => addActivity('morning')}
              className="flex items-center gap-2 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Morning Activity
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-2">Afternoon Activities</label>
          <div className="space-y-2">
            {day.afternoon_activities.map((activity, actIndex) => (
              <div key={actIndex} className="flex gap-2">
                <input
                  type="text"
                  value={activity}
                  onChange={(e) => updateActivity('afternoon', actIndex, e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Activity description"
                />
                <button
                  onClick={() => removeActivity('afternoon', actIndex)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              onClick={() => addActivity('afternoon')}
              className="flex items-center gap-2 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Afternoon Activity
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-2">Evening Activities</label>
          <div className="space-y-2">
            {day.evening_activities.map((activity, actIndex) => (
              <div key={actIndex} className="flex gap-2">
                <input
                  type="text"
                  value={activity}
                  onChange={(e) => updateActivity('evening', actIndex, e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Activity description"
                />
                <button
                  onClick={() => removeActivity('evening', actIndex)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              onClick={() => addActivity('evening')}
              className="flex items-center gap-2 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Evening Activity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
