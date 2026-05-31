import type { HealthStatus } from '../types/patient';

interface MetricProps {
  label: string;
  value: number | null;
  unit: string;
  status: HealthStatus;
  range: string;
}

const statusColors: Record<HealthStatus, string> = {
  normal: 'text-emerald-600',
  borderline: 'text-amber-600',
  abnormal: 'text-rose-600',
  unknown: 'text-slate-400',
};

const statusBg: Record<HealthStatus, string> = {
  normal: 'bg-emerald-50 border-emerald-100',
  borderline: 'bg-amber-50 border-amber-100',
  abnormal: 'bg-rose-50 border-rose-100',
  unknown: 'bg-slate-50 border-slate-100',
};

export default function MetricCard({ label, value, unit, status, range }: MetricProps) {
  return (
    <div className={`rounded-xl border p-4 ${statusBg[status]}`}>
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${statusColors[status]}`}>
        {value !== null ? value : '—'}
        <span className="text-sm font-normal ml-1 text-slate-400">{unit}</span>
      </p>
      <p className="text-xs text-slate-400 mt-1">Normal: {range}</p>
    </div>
  );
}
