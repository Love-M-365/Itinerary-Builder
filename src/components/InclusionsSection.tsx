import { Plus, Trash2 } from 'lucide-react';
import { Inclusion } from '../types/itinerary';

interface Props {
  inclusions: Inclusion[];
  onChange: (inclusions: Inclusion[]) => void;
}

export default function InclusionsSection({ inclusions, onChange }: Props) {
  const addInclusion = () => {
    onChange([...inclusions, { category: '', count: 0, details: '', status: '' }]);
  };

  const updateInclusion = (index: number, field: keyof Inclusion, value: string | number) => {
    const newInclusions = [...inclusions];
    newInclusions[index] = { ...newInclusions[index], [field]: value };
    onChange(newInclusions);
  };

  const removeInclusion = (index: number) => {
    onChange(inclusions.filter((_, i) => i !== index));
  };

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Inclusion Summary</h3>
        <button
          onClick={addInclusion}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Inclusion
        </button>
      </div>

      <div className="space-y-4">
        {inclusions.map((inclusion, index) => (
          <div key={index} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-slate-900">Inclusion {index + 1}</h4>
              {inclusions.length > 1 && (
                <button
                  onClick={() => removeInclusion(index)}
                  className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <input
                  type="text"
                  value={inclusion.category}
                  onChange={(e) => updateInclusion(index, 'category', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Flight, Hotel, Tourist Tax"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Count</label>
                <input
                  type="number"
                  value={inclusion.count}
                  onChange={(e) => updateInclusion(index, 'count', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Details</label>
                <textarea
                  value={inclusion.details}
                  onChange={(e) => updateInclusion(index, 'details', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                  placeholder="e.g., All Flights Mentioned"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status/Comments</label>
                <input
                  type="text"
                  value={inclusion.status}
                  onChange={(e) => updateInclusion(index, 'status', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Awaiting Confirmation, Included"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
