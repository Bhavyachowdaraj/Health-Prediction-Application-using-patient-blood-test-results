import { useState } from 'react';
import { Plus, Search, Users, TrendingUp, AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';
import type { Patient } from '../types/patient';
import { getOverallStatus } from '../types/patient';
import { usePatients } from '../hooks/usePatients';
import PatientRow from './PatientRow';
import PatientForm from './PatientForm';
import PatientDetail from './PatientDetail';
import DeleteModal from './DeleteModal';
import LoadingSpinner from './LoadingSpinner';

type Modal = { kind: 'none' } | { kind: 'create' } | { kind: 'edit'; patient: Patient } | { kind: 'view'; patient: Patient } | { kind: 'delete'; patient: Patient };

export default function PatientList() {
  const { patients, loading, error, createPatient, updatePatient, deletePatient, refetch } = usePatients();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<Modal>({ kind: 'none' });
  const [deleting, setDeleting] = useState(false);

  const filtered = patients.filter(
    (p) =>
      p.full_name.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: patients.length,
    normal: patients.filter((p) => getOverallStatus(p) === 'normal').length,
    borderline: patients.filter((p) => getOverallStatus(p) === 'borderline').length,
    abnormal: patients.filter((p) => getOverallStatus(p) === 'abnormal').length,
  };

  const handleDelete = async () => {
    if (modal.kind !== 'delete') return;
    setDeleting(true);
    try {
      await deletePatient(modal.patient.id);
      setModal({ kind: 'none' });
    } finally {
      setDeleting(false);
    }
  };

  const openEdit = (patient: Patient) => setModal({ kind: 'edit', patient });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<Users className="w-5 h-5 text-slate-500" />} label="Total Patients" value={stats.total} bg="bg-white" />
        <StatCard icon={<CheckCircle className="w-5 h-5 text-emerald-500" />} label="Normal" value={stats.normal} bg="bg-emerald-50" valueColor="text-emerald-700" />
        <StatCard icon={<TrendingUp className="w-5 h-5 text-amber-500" />} label="Borderline" value={stats.borderline} bg="bg-amber-50" valueColor="text-amber-700" />
        <StatCard icon={<AlertCircle className="w-5 h-5 text-rose-500" />} label="Abnormal" value={stats.abnormal} bg="bg-rose-50" valueColor="text-rose-700" />
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 bg-white"
          />
        </div>
        <button
          onClick={refetch}
          className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors"
          title="Refresh"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
        <button
          onClick={() => setModal({ kind: 'create' })}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Patient
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? (
          <LoadingSpinner message="Loading patient records..." />
        ) : error ? (
          <div className="flex flex-col items-center gap-3 py-16 text-rose-600">
            <AlertCircle className="w-8 h-8" />
            <p className="text-sm">{error}</p>
            <button onClick={refetch} className="text-sm text-teal-600 hover:underline">Try again</button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-slate-400">
            <Users className="w-10 h-10" />
            <p className="text-sm font-medium">
              {search ? 'No patients match your search' : 'No patient records yet'}
            </p>
            {!search && (
              <button
                onClick={() => setModal({ kind: 'create' })}
                className="text-sm text-teal-600 hover:underline"
              >
                Add your first patient
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Date of Birth</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Glucose (mg/dL)</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Haemoglobin (g/dL)</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Cholesterol (mg/dL)</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((patient) => (
                  <PatientRow
                    key={patient.id}
                    patient={patient}
                    onView={(p) => setModal({ kind: 'view', patient: p })}
                    onEdit={(p) => setModal({ kind: 'edit', patient: p })}
                    onDelete={(p) => setModal({ kind: 'delete', patient: p })}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {filtered.length > 0 && (
        <p className="text-xs text-slate-400 mt-3 px-1">
          Showing {filtered.length} of {patients.length} records
        </p>
      )}

      {/* Modals */}
      {modal.kind === 'create' && (
        <PatientForm
          patient={null}
          onSubmit={createPatient}
          onClose={() => setModal({ kind: 'none' })}
        />
      )}

      {modal.kind === 'edit' && (
        <PatientForm
          patient={modal.patient}
          onSubmit={(data) => updatePatient(modal.patient.id, data)}
          onClose={() => setModal({ kind: 'none' })}
        />
      )}

      {modal.kind === 'view' && (
        <PatientDetail
          patient={modal.patient}
          onEdit={(p) => setModal({ kind: 'edit', patient: p })}
          onDelete={deletePatient}
          onClose={() => setModal({ kind: 'none' })}
        />
      )}

      {modal.kind === 'delete' && (
        <DeleteModal
          patient={modal.patient}
          onConfirm={handleDelete}
          onClose={() => setModal({ kind: 'none' })}
          deleting={deleting}
        />
      )}
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  bg?: string;
  valueColor?: string;
}

function StatCard({ icon, label, value, bg = 'bg-white', valueColor = 'text-slate-800' }: StatCardProps) {
  return (
    <div className={`${bg} rounded-2xl border border-slate-100 p-4 shadow-sm`}>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs text-slate-500 font-medium">{label}</span>
      </div>
      <p className={`text-3xl font-bold ${valueColor}`}>{value}</p>
    </div>
  );
}
