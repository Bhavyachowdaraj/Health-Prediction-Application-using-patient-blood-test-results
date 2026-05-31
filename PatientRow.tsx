import { Eye, Edit2, Trash2 } from 'lucide-react';
import type { Patient } from '../types/patient';
import { getOverallStatus } from '../types/patient';
import StatusBadge from './StatusBadge';

interface Props {
  patient: Patient;
  onView: (patient: Patient) => void;
  onEdit: (patient: Patient) => void;
  onDelete: (patient: Patient) => void;
}

export default function PatientRow({ patient, onView, onEdit, onDelete }: Props) {
  const status = getOverallStatus(patient);
  const age = Math.floor(
    (new Date().getTime() - new Date(patient.date_of_birth).getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  );

  return (
    <tr className="border-b border-slate-100 hover:bg-slate-50/60 transition-colors group">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center shrink-0">
            <span className="text-sm font-semibold text-teal-700">{patient.full_name.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">{patient.full_name}</p>
            <p className="text-xs text-slate-400">{patient.email}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
        {new Date(patient.date_of_birth).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
        <span className="text-xs text-slate-400 ml-1">({age}y)</span>
      </td>
      <td className="px-6 py-4 text-sm text-slate-700 font-mono whitespace-nowrap">
        {patient.glucose ?? '—'}
      </td>
      <td className="px-6 py-4 text-sm text-slate-700 font-mono whitespace-nowrap">
        {patient.haemoglobin ?? '—'}
      </td>
      <td className="px-6 py-4 text-sm text-slate-700 font-mono whitespace-nowrap">
        {patient.cholesterol ?? '—'}
      </td>
      <td className="px-6 py-4">
        <StatusBadge status={status} />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onView(patient)}
            title="View details"
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-teal-100 text-slate-400 hover:text-teal-700 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEdit(patient)}
            title="Edit record"
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(patient)}
            title="Delete record"
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}
