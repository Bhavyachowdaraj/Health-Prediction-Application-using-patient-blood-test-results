export interface Patient {
  id: string;
  full_name: string;
  date_of_birth: string;
  email: string;
  glucose: number | null;
  haemoglobin: number | null;
  cholesterol: number | null;
  remarks: string;
  created_at: string;
  updated_at: string;
}

export type PatientInsert = Omit<Patient, 'id' | 'created_at' | 'updated_at'>;
export type PatientUpdate = Partial<PatientInsert>;

export interface PatientFormData {
  full_name: string;
  date_of_birth: string;
  email: string;
  glucose: string;
  haemoglobin: string;
  cholesterol: string;
}

export type HealthStatus = 'normal' | 'borderline' | 'abnormal' | 'unknown';

export function getGlucoseStatus(value: number | null): HealthStatus {
  if (value === null) return 'unknown';
  if (value < 70 || value >= 126) return 'abnormal';
  if (value >= 100) return 'borderline';
  return 'normal';
}

export function getHaemoglobinStatus(value: number | null): HealthStatus {
  if (value === null) return 'unknown';
  if (value < 12.0 || value > 17.5) return 'abnormal';
  return 'normal';
}

export function getCholesterolStatus(value: number | null): HealthStatus {
  if (value === null) return 'unknown';
  if (value >= 240) return 'abnormal';
  if (value >= 200) return 'borderline';
  return 'normal';
}

export function getOverallStatus(patient: Patient): HealthStatus {
  const statuses = [
    getGlucoseStatus(patient.glucose),
    getHaemoglobinStatus(patient.haemoglobin),
    getCholesterolStatus(patient.cholesterol),
  ];
  if (statuses.includes('abnormal')) return 'abnormal';
  if (statuses.includes('borderline')) return 'borderline';
  if (statuses.includes('unknown')) return 'unknown';
  return 'normal';
}
