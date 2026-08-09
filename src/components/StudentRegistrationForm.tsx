import { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Calendar,
  Users,
  MapPin,
  GraduationCap,
  IdCard,
  UserCheck,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { supabase, emptyStudent, type Student } from '@/lib/supabase';

const programs = [
  'Computer Science',
  'Business Administration',
  'Mechanical Engineering',
  'Electrical Engineering',
  'Civil Engineering',
  'Medicine',
  'Law',
  'Psychology',
  'Biology',
  'Mathematics',
  'Literature',
  'Economics',
];

const years = ['First Year', 'Second Year', 'Third Year', 'Fourth Year', 'Graduate'];

const genders = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

type FieldProps = {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  required?: boolean;
  error?: string;
  className?: string;
};

function Field({ label, icon, children, required, error, className = '' }: FieldProps) {
  return (
    <div className={className}>
      <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
        {icon && <span className="text-slate-400">{icon}</span>}
        {label}
        {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs text-rose-500">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-sky-500/10';

export default function StudentRegistrationForm() {
  const [form, setForm] = useState<Student>(emptyStudent);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (key: keyof Student, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.first_name.trim()) e.first_name = 'First name is required';
    if (!form.last_name.trim()) e.last_name = 'Last name is required';
    if (!form.email.trim()) {
      e.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Enter a valid email address';
    }
    if (!form.program) e.program = 'Please select a program';
    if (!form.date_of_birth) e.date_of_birth = 'Date of birth is required';
    if (form.phone && !/^[\d\s+()-]{7,}$/.test(form.phone))
      e.phone = 'Enter a valid phone number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSuccess(false);
    try {
      const { error } = await supabase.from('students').insert(form);
      if (error) throw error;
      setSuccess(true);
      setForm(emptyStudent);
      setErrors({});
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setErrors({ submit: message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/40 to-slate-100 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-500/30">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Student Registration
          </h1>
          <p className="mt-2 text-base text-slate-500">
            Fill in your details below to enroll. Fields marked with{' '}
            <span className="text-rose-500">*</span> are required.
          </p>
        </div>

        {/* Success banner */}
        {success && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 shadow-sm">
            <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
            <div>
              <p className="font-semibold">Registration successful!</p>
              <p className="text-sm text-emerald-700">
                Your details have been saved. You can register another student below.
              </p>
            </div>
          </div>
        )}

        {/* Submit error */}
        {errors.submit && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800 shadow-sm">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-600" />
            <p className="text-sm">{errors.submit}</p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8"
        >
          {/* Personal Information */}
          <section>
            <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900">
              <User className="h-5 w-5 text-sky-500" />
              Personal Information
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="First Name" icon={<User size={14} />} required error={errors.first_name}>
                <input
                  type="text"
                  value={form.first_name}
                  onChange={(e) => update('first_name', e.target.value)}
                  placeholder="Jane"
                  className={inputClass}
                />
              </Field>
              <Field label="Last Name" icon={<User size={14} />} required error={errors.last_name}>
                <input
                  type="text"
                  value={form.last_name}
                  onChange={(e) => update('last_name', e.target.value)}
                  placeholder="Doe"
                  className={inputClass}
                />
              </Field>
              <Field label="Email" icon={<Mail size={14} />} required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="jane.doe@university.edu"
                  className={inputClass}
                />
              </Field>
              <Field label="Phone" icon={<Phone size={14} />} error={errors.phone}>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className={inputClass}
                />
              </Field>
              <Field
                label="Date of Birth"
                icon={<Calendar size={14} />}
                required
                error={errors.date_of_birth}
              >
                <input
                  type="date"
                  value={form.date_of_birth}
                  onChange={(e) => update('date_of_birth', e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Gender" icon={<Users size={14} />}>
                <select
                  value={form.gender}
                  onChange={(e) => update('gender', e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select gender</option>
                  {genders.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </section>

          {/* Address */}
          <section>
            <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900">
              <MapPin className="h-5 w-5 text-sky-500" />
              Address
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Street Address" icon={<MapPin size={14} />} className="sm:col-span-2">
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  placeholder="123 University Ave"
                  className={inputClass}
                />
              </Field>
              <Field label="City" icon={<MapPin size={14} />}>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                  placeholder="Springfield"
                  className={inputClass}
                />
              </Field>
              <Field label="State / Province" icon={<MapPin size={14} />}>
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => update('state', e.target.value)}
                  placeholder="Illinois"
                  className={inputClass}
                />
              </Field>
              <Field label="ZIP / Postal Code" icon={<MapPin size={14} />}>
                <input
                  type="text"
                  value={form.zip_code}
                  onChange={(e) => update('zip_code', e.target.value)}
                  placeholder="62701"
                  className={inputClass}
                />
              </Field>
              <Field label="Country" icon={<MapPin size={14} />}>
                <input
                  type="text"
                  value={form.country}
                  onChange={(e) => update('country', e.target.value)}
                  placeholder="United States"
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {/* Academic Information */}
          <section>
            <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900">
              <GraduationCap className="h-5 w-5 text-sky-500" />
              Academic Information
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field
                label="Program of Study"
                icon={<GraduationCap size={14} />}
                required
                error={errors.program}
              >
                <select
                  value={form.program}
                  onChange={(e) => update('program', e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select a program</option>
                  {programs.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Year of Study" icon={<Calendar size={14} />}>
                <select
                  value={form.year_of_study}
                  onChange={(e) => update('year_of_study', e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select year</option>
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </Field>
              <Field
                label="Student ID Number"
                icon={<IdCard size={14} />}
                className="sm:col-span-2"
              >
                <input
                  type="text"
                  value={form.student_id_number}
                  onChange={(e) => update('student_id_number', e.target.value)}
                  placeholder="STU-2026-0001"
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {/* Guardian Information */}
          <section>
            <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900">
              <UserCheck className="h-5 w-5 text-sky-500" />
              Guardian Information
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Guardian Name" icon={<User size={14} />}>
                <input
                  type="text"
                  value={form.guardian_name}
                  onChange={(e) => update('guardian_name', e.target.value)}
                  placeholder="John Doe"
                  className={inputClass}
                />
              </Field>
              <Field label="Guardian Phone" icon={<Phone size={14} />}>
                <input
                  type="tel"
                  value={form.guardian_phone}
                  onChange={(e) => update('guardian_phone', e.target.value)}
                  placeholder="+1 (555) 987-6543"
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={() => {
                setForm(emptyStudent);
                setErrors({});
                setSuccess(false);
              }}
              disabled={submitting}
              className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition-all duration-200 hover:shadow-xl hover:shadow-sky-500/40 hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit Registration
                </>
              )}
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          Your information is stored securely and used only for enrollment purposes.
        </p>
      </div>
    </div>
  );
}
