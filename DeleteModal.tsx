import { AlertTriangle, Trash2 } from 'lucide-react';
import type { Patient } from '../types/patient';

interface Props {
  patient: Patient;
  onConfirm: () => Promise<void>;
  onClose: () => void;
  deleting: boolean;
}

export default function DeleteModal({ patient, onConfirm, onClose, deleting }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 bg-rose-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-7 h-7 text-rose-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Delete Patient Record</h2>
            <p className="text-sm text-slate-500 mt-1">
              Are you sure you want to permanently delete the record for{' '}
              <span className="font-semibold text-slate-700">{patient.full_name}</span>? This action cannot be undone.
            </p>
          </div>
          <div className="flex w-full gap-3">
            <button
              onClick={onClose}
              disabled={deleting}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={deleting}
              className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
