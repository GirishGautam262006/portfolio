import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Student = {
  id?: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  program: string;
  year_of_study: string;
  student_id_number: string;
  guardian_name: string;
  guardian_phone: string;
};

export const emptyStudent: Student = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  date_of_birth: '',
  gender: '',
  address: '',
  city: '',
  state: '',
  zip_code: '',
  country: '',
  program: '',
  year_of_study: '',
  student_id_number: '',
  guardian_name: '',
  guardian_phone: '',
};
