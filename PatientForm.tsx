import { useState, useEffect } from 'react';
import { X, Loader2, Brain } from 'lucide-react';
import type { Patient, PatientFormData } from '../types/patient';

interface Props {
  patient: Patient | null;
  onSubmit: (data: PatientFormData) => Promise<void>;
  onClose: () => void;
}

const emptyForm: PatientFormData = {
  full_name: '',
  date_of_birth: '',
  email: '',
  glucose: '',
  haemoglobin: '',
  cholesterol: '',
};

function toFormData(p: Patient): PatientFormData {
  return {
    full_name: p.full_name,
    date_of_birth: p.date_of_birth,
    email: p.email,
    glucose: p.glucose?.toString() ?? '',
    haemoglobin: p.haemoglobin?.toString() ?? '',
    cholesterol: p.cholesterol?.toString() ?? '',
  };
}

function validate(form: PatientFormData): Partial<Record<keyof PatientFormData, string>> {
  const errors: Partial<Record<keyof PatientFormData, string>> = {};

  if (!form.full_name.trim()) errors.full_name = 'Full name is required';
  else if (form.full_name.trim().length < 2) errors.full_name = 'Name must be at least 2 characters';

  if (!form.date_of_birth) {
    errors.date_of_birth = 'Date of birth is required';
  } else if (new Date(form.date_of_birth) > new Date()) {
    errors.date_of_birth = 'Date of birth cannot be in the future';
  }

  if (!form.email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address';
  }

  const numFields: (keyof PatientFormData)[] = ['glucose', 'haemoglobin', 'cholesterol'];
  for (const field of numFields) {
    const val = form[field];
    if (!val) {
      errors[field] = 'This field is required';
    } else if (isNaN(Number(val)) || Number(val) <= 0) {
      errors[field] = 'Must be a positive number';
    }
  }

  return errors;
}

export default function PatientForm({ patient, onSubmit, onClose }: Props) {
  const [form, setForm] = useState<PatientFormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof PatientFormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    setForm(patient ? toFormData(patient) : emptyForm);
    setErrors({});
    setSubmitError(null);
  }, [patient]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof PatientFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              {patient ? 'Edit Patient Record' : 'New Patient Record'}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {patient ? 'Update details and regenerate AI analysis' : 'Fill in details to generate AI health prediction'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Personal Information */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Personal Information</h3>
            <div className="space-y-4">
              <Field
                label="Full Name"
                name="full_name"
                type="text"
                value={form.full_name}
                onChange={handleChange}
                error={errors.full_name}
                placeholder="e.g. John Smith"
              />
              <Field
                label="Date of Birth"
                name="date_of_birth"
                type="date"
                value={form.date_of_birth}
                onChange={handleChange}
                error={errors.date_of_birth}
                max={today}
              />
              <Field
                label="Email Address"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="e.g. john@example.com"
              />
            </div>
          </div>

          {/* Blood Test Values */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Blood Test Results</h3>
            <div className="grid grid-cols-3 gap-3">
              <Field
                label="Glucose"
                name="glucose"
                type="number"
                value={form.glucose}
                onChange={handleChange}
                error={errors.glucose}
                placeholder="mg/dL"
                hint="70–99 normal"
              />
              <Field
                label="Haemoglobin"
                name="haemoglobin"
                type="number"
                value={form.haemoglobin}
                onChange={handleChange}
                error={errors.haemoglobin}
                placeholder="g/dL"
                hint="12–17.5 normal"
              />
              <Field
                label="Cholesterol"
                name="cholesterol"
                type="number"
                value={form.cholesterol}
                onChange={handleChange}
                error={errors.cholesterol}
                placeholder="mg/dL"
                hint="< 200 normal"
              />
            </div>
          </div>

          {submitError && (
            <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 text-sm text-rose-700">
              {submitError}
            </div>
          )}

          {submitting && (
            <div className="bg-teal-50 border border-teal-200 rounded-lg p-3 flex items-center gap-2 text-sm text-teal-700">
              <Brain className="w-4 h-4 animate-pulse" />
              Generating AI health prediction...
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : patient ? (
                'Update Record'
              ) : (
                'Create & Analyse'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
  hint?: string;
  max?: string;
}

function Field({ label, name, type, value, onChange, error, placeholder, hint, max }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        max={max}
        step={type === 'number' ? '0.01' : undefined}
        min={type === 'number' ? '0' : undefined}
        className={`w-full px-3 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 ${
          error
            ? 'border-rose-300 bg-rose-50 text-rose-800'
            : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
        }`}
      />
      {hint && !error && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
      {error && <p className="text-xs text-rose-600 mt-1">{error}</p>}
    </div>
  );
}
