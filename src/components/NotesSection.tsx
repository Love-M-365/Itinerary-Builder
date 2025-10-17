import { Plus, Trash2 } from 'lucide-react';
import { ImportantNote } from '../types/itinerary';

interface Props {
  notes: ImportantNote[];
  onChange: (notes: ImportantNote[]) => void;
}

export default function NotesSection({ notes, onChange }: Props) {
  const addNote = () => {
    onChange([...notes, { point: '', details: '' }]);
  };

  const updateNote = (index: number, field: keyof ImportantNote, value: string) => {
    const newNotes = [...notes];
    newNotes[index] = { ...newNotes[index], [field]: value };
    onChange(newNotes);
  };

  const removeNote = (index: number) => {
    onChange(notes.filter((_, i) => i !== index));
  };

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Important Notes</h3>
        <button
          onClick={addNote}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Note
        </button>
      </div>

      <div className="space-y-4">
        {notes.map((note, index) => (
          <div key={index} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-slate-900">Note {index + 1}</h4>
              {notes.length > 1 && (
                <button
                  onClick={() => removeNote(index)}
                  className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Point</label>
                <input
                  type="text"
                  value={note.point}
                  onChange={(e) => updateNote(index, 'point', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Airlines Standard Policy"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Details</label>
                <textarea
                  value={note.details}
                  onChange={(e) => updateNote(index, 'details', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                  placeholder="Detailed information..."
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
