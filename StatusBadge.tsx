import type { HealthStatus } from '../types/patient';

interface Props {
  status: HealthStatus;
  size?: 'sm' | 'md';
}

const config: Record<HealthStatus, { label: string; classes: string; dot: string }> = {
  normal: {
    label: 'Normal',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  borderline: {
    label: 'Borderline',
    classes: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
  },
  abnormal: {
    label: 'Abnormal',
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-500',
  },
  unknown: {
    label: 'Pending',
    classes: 'bg-slate-50 text-slate-500 border-slate-200',
    dot: 'bg-slate-400',
  },
};

export default function StatusBadge({ status, size = 'sm' }: Props) {
  const { label, classes, dot } = config[status];
  const textSize = size === 'md' ? 'text-sm px-3 py-1' : 'text-xs px-2 py-0.5';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${textSize} ${classes}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
