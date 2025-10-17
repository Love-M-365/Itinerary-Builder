import { Plus, Trash2 } from 'lucide-react';
import { Exclusion } from '../types/itinerary';

interface Props {
  exclusions: Exclusion[];
  onChange: (exclusions: Exclusion[]) => void;
}

export default function ExclusionsSection({ exclusions, onChange }: Props) {
  const addExclusion = () => {
    onChange([...exclusions, { item: '' }]);
  };

  const updateExclusion = (index: number, value: string) => {
    const newExclusions = [...exclusions];
    newExclusions[index] = { ...newExclusions[index], item: value };
    onChange(newExclusions);
  };

  const removeExclusion = (index: number) => {
    onChange(exclusions.filter((_, i) => i !== index));
  };

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Exclusions</h3>
        <button
          onClick={addExclusion}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Exclusion
        </button>
      </div>

      <div className="space-y-3">
        {exclusions.map((exclusion, index) => (
          <div key={index} className="flex gap-2">
            <input
              type="text"
              value={exclusion.item}
              onChange={(e) => updateExclusion(index, e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Personal expenses, Travel insurance"
            />
            {exclusions.length > 1 && (
              <button
                onClick={() => removeExclusion(index)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
