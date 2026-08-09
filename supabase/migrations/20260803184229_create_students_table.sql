/*
# Create students table (single-tenant, no auth)

1. New Tables
- `students`
  - `id` (uuid, primary key)
  - `first_name` (text, not null)
  - `last_name` (text, not null)
  - `email` (text, not null)
  - `phone` (text)
  - `date_of_birth` (date)
  - `gender` (text)
  - `address` (text)
  - `city` (text)
  - `state` (text)
  - `zip_code` (text)
  - `country` (text)
  - `program` (text, not null) - course/program of study
  - `year_of_study` (text) - e.g. "First Year"
  - `student_id_number` (text) - school-issued ID
  - `guardian_name` (text)
  - `guardian_phone` (text)
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `students`.
- Allow anon + authenticated CRUD because this is a single-tenant registration form with no sign-in.

3. Notes
- This is a public registration form; any visitor can submit. Data is intentionally shared.
- No user_id column since there is no auth flow.
*/

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text,
  date_of_birth date,
  gender text,
  address text,
  city text,
  state text,
  zip_code text,
  country text,
  program text NOT NULL,
  year_of_study text,
  student_id_number text,
  guardian_name text,
  guardian_phone text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_students" ON students;
CREATE POLICY "anon_select_students" ON students FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_students" ON students;
CREATE POLICY "anon_insert_students" ON students FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_students" ON students;
CREATE POLICY "anon_update_students" ON students FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_students" ON students;
CREATE POLICY "anon_delete_students" ON students FOR DELETE
  TO anon, authenticated USING (true);
