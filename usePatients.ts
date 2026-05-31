import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { Patient, PatientFormData } from '../types/patient';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase
      .from('patients')
      .select('*')
      .order('created_at', { ascending: false });

    if (err) {
      setError(err.message);
    } else {
      setPatients(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const fetchRemarks = async (formData: PatientFormData): Promise<string> => {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/health-predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Apikey': SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        full_name: formData.full_name,
        date_of_birth: formData.date_of_birth,
        glucose: parseFloat(formData.glucose),
        haemoglobin: parseFloat(formData.haemoglobin),
        cholesterol: parseFloat(formData.cholesterol),
      }),
    });

    if (!response.ok) throw new Error('Failed to fetch AI health prediction');
    const result = await response.json();
    return result.remarks ?? '';
  };

  const createPatient = async (formData: PatientFormData): Promise<Patient> => {
    const remarks = await fetchRemarks(formData);

    const { data, error: err } = await supabase
      .from('patients')
      .insert({
        full_name: formData.full_name,
        date_of_birth: formData.date_of_birth,
        email: formData.email,
        glucose: parseFloat(formData.glucose),
        haemoglobin: parseFloat(formData.haemoglobin),
        cholesterol: parseFloat(formData.cholesterol),
        remarks,
      })
      .select()
      .single();

    if (err) throw new Error(err.message);
    await fetchPatients();
    return data;
  };

  const updatePatient = async (id: string, formData: PatientFormData): Promise<void> => {
    const remarks = await fetchRemarks(formData);

    const { error: err } = await supabase
      .from('patients')
      .update({
        full_name: formData.full_name,
        date_of_birth: formData.date_of_birth,
        email: formData.email,
        glucose: parseFloat(formData.glucose),
        haemoglobin: parseFloat(formData.haemoglobin),
        cholesterol: parseFloat(formData.cholesterol),
        remarks,
      })
      .eq('id', id);

    if (err) throw new Error(err.message);
    await fetchPatients();
  };

  const deletePatient = async (id: string): Promise<void> => {
    const { error: err } = await supabase.from('patients').delete().eq('id', id);
    if (err) throw new Error(err.message);
    await fetchPatients();
  };

  return { patients, loading, error, createPatient, updatePatient, deletePatient, refetch: fetchPatients };
}
