import { Plus, Trash2 } from 'lucide-react';
import { PaymentInstallment } from '../types/itinerary';

interface Props {
  installments: PaymentInstallment[];
  onChange: (installments: PaymentInstallment[]) => void;
  totalAmount: number;
  tcsCollected: boolean;
  onTcsChange: (value: boolean) => void;
}

export default function PaymentSection({ installments, onChange, totalAmount, tcsCollected, onTcsChange }: Props) {
  const addInstallment = () => {
    onChange([
      ...installments,
      { installment_number: installments.length + 1, amount: 0, due_date: '' },
    ]);
  };

  const updateInstallment = (index: number, field: keyof PaymentInstallment, value: string | number) => {
    const newInstallments = [...installments];
    newInstallments[index] = { ...newInstallments[index], [field]: value };
    onChange(newInstallments);
  };

  const removeInstallment = (index: number) => {
    const newInstallments = installments.filter((_, i) => i !== index);
    onChange(newInstallments.map((inst, i) => ({ ...inst, installment_number: i + 1 })));
  };

  return (
    <div className="mt-8 space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Payment Plan</h3>

      <div className="bg-violet-50 border border-violet-200 rounded-lg p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Total Amount
            </label>
            <div className="text-lg font-semibold text-slate-900">
              ₹ {totalAmount.toLocaleString()} For {installments.length} Pax (Inclusive Of GST)
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">TCS</label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={tcsCollected}
                  onChange={() => onTcsChange(true)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm text-slate-700">Collected</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={!tcsCollected}
                  onChange={() => onTcsChange(false)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm text-slate-700">Not Collected</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h4 className="font-medium text-slate-900">Installments</h4>
        <button
          onClick={addInstallment}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Installment
        </button>
      </div>

      <div className="space-y-4">
        {installments.map((installment, index) => (
          <div key={index} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-slate-900">Installment {installment.installment_number}</h4>
              {installments.length > 1 && (
                <button
                  onClick={() => removeInstallment(index)}
                  className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Amount</label>
                <input
                  type="number"
                  value={installment.amount}
                  onChange={(e) => updateInstallment(index, 'amount', parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Due Date</label>
                <input
                  type="text"
                  value={installment.due_date}
                  onChange={(e) => updateInstallment(index, 'due_date', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Initial Payment, Post Visa Approval"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
