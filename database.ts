export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      patients: {
        Row: {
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
        };
        Insert: {
          id?: string;
          full_name: string;
          date_of_birth: string;
          email: string;
          glucose?: number | null;
          haemoglobin?: number | null;
          cholesterol?: number | null;
          remarks?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string;
          date_of_birth?: string;
          email?: string;
          glucose?: number | null;
          haemoglobin?: number | null;
          cholesterol?: number | null;
          remarks?: string;
          updated_at?: string;
        };
      };
    };
  };
}
