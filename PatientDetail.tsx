import { useState } from 'react';
import { X, Edit2, Trash2, Calendar, Mail, Brain } from 'lucide-react';
import type { Patient } from '../types/patient';
import {
  getGlucoseStatus,
  getHaemoglobinStatus,
  getCholesterolStatus,
  getOverallStatus,
} from '../types/patient';
import MetricCard from './MetricCard';
import StatusBadge from './StatusBadge';
import DeleteModal from './DeleteModal';

interface Props {
  patient: Patient;
  onEdit: (patient: Patient) => void;
  onDelete: (id: string) => Promise<void>;
  onClose: () => void;
}

export default function PatientDetail({ patient, onEdit, onDelete, onClose }: Props) {
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(patient.id);
      onClose();
    } finally {
      setDeleting(false);
      setShowDelete(false);
    }
  };

  const age = Math.floor(
    (new Date().getTime() - new Date(patient.date_of_birth).getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  );

  const overallStatus = getOverallStatus(patient);

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold text-teal-700">
                  {patient.full_name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">{patient.full_name}</h2>
                <div className="flex items-center gap-3 mt-0.5">
                  <StatusBadge status={overallStatus} size="sm" />
                  <span className="text-xs text-slate-400">Age {age}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Personal Info */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>{new Date(patient.date_of_birth).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="truncate">{patient.email}</span>
              </div>
            </div>

            {/* Metrics */}
            <div>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Blood Test Results</h3>
              <div className="grid grid-cols-3 gap-3">
                <MetricCard
                  label="Glucose"
                  value={patient.glucose}
                  unit="mg/dL"
                  status={getGlucoseStatus(patient.glucose)}
                  range="70–99"
                />
                <MetricCard
                  label="Haemoglobin"
                  value={patient.haemoglobin}
                  unit="g/dL"
                  status={getHaemoglobinStatus(patient.haemoglobin)}
                  range="12–17.5"
                />
                <MetricCard
                  label="Cholesterol"
                  value={patient.cholesterol}
                  unit="mg/dL"
                  status={getCholesterolStatus(patient.cholesterol)}
                  range="< 200"
                />
              </div>
            </div>

            {/* AI Remarks */}
            {patient.remarks && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Brain className="w-4 h-4 text-teal-600" />
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Health Analysis</h3>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                  <pre className="text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">{patient.remarks}</pre>
                </div>
              </div>
            )}

            {/* Record Meta */}
            <p className="text-xs text-slate-400">
              Created {new Date(patient.created_at).toLocaleDateString()} · Updated {new Date(patient.updated_at).toLocaleDateString()}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 p-6 border-t border-slate-100">
            <button
              onClick={() => setShowDelete(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-sm font-medium transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
            <button
              onClick={() => onEdit(patient)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit Record
            </button>
          </div>
        </div>
      </div>

      {showDelete && (
        <DeleteModal
          patient={patient}
          onConfirm={handleDelete}
          onClose={() => setShowDelete(false)}
          deleting={deleting}
        />
      )}
    </>
  );
}
