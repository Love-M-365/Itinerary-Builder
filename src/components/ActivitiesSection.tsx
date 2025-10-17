import { Plus, Trash2 } from 'lucide-react';
import { Activity } from '../types/itinerary';

interface Props {
  activities: Activity[];
  onChange: (activities: Activity[]) => void;
}

export default function ActivitiesSection({ activities, onChange }: Props) {
  const addActivity = () => {
    onChange([...activities, { city: '', activity: '', type: '', time_required: '' }]);
  };

  const updateActivity = (index: number, field: keyof Activity, value: string) => {
    const newActivities = [...activities];
    newActivities[index] = { ...newActivities[index], [field]: value };
    onChange(newActivities);
  };

  const removeActivity = (index: number) => {
    onChange(activities.filter((_, i) => i !== index));
  };

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Activity Table</h3>
        <button
          onClick={addActivity}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Activity
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-slate-900">Activity {index + 1}</h4>
              {activities.length > 1 && (
                <button
                  onClick={() => removeActivity(index)}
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
                  value={activity.city}
                  onChange={(e) => updateActivity(index, 'city', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Rio De Janeiro"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Activity</label>
                <input
                  type="text"
                  value={activity.activity}
                  onChange={(e) => updateActivity(index, 'activity', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Sydney Harbour Cruise & Taronga Zoo"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                <input
                  type="text"
                  value={activity.type}
                  onChange={(e) => updateActivity(index, 'type', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Nature/Sightseeing, Airlines Standard"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Time Required</label>
                <input
                  type="text"
                  value={activity.time_required}
                  onChange={(e) => updateActivity(index, 'time_required', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 2-3 Hours"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
