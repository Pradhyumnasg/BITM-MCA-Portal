-- Create custom types
CREATE TYPE user_role AS ENUM ('student', 'faculty', 'admin', 'hod');

-- Users table extending the built-in auth.users table
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role user_role NOT NULL DEFAULT 'student',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Students table
CREATE TABLE IF NOT EXISTS public.students (
  id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL PRIMARY KEY,
  usn TEXT UNIQUE NOT NULL,
  semester INTEGER,
  current_cgpa DECIMAL(4,2),
  is_placed BOOLEAN DEFAULT false,
  placement_company TEXT,
  placement_package TEXT,
  placement_year INTEGER
);

-- Faculty table
CREATE TABLE IF NOT EXISTS public.faculty (
  id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL PRIMARY KEY,
  department TEXT DEFAULT 'MCA',
  assigned_subjects TEXT[]
);

-- LMS Content table
CREATE TABLE IF NOT EXISTS public.lms_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  subject_name TEXT NOT NULL,
  uploaded_by UUID REFERENCES public.faculty(id) ON DELETE SET NULL,
  semester INTEGER,
  material_type TEXT CHECK (material_type IN ('Notes', 'Assignment', 'Syllabus')),
  file_url TEXT NOT NULL,
  upload_date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Research Publications table
CREATE TABLE IF NOT EXISTS public.research_publications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  faculty_id UUID REFERENCES public.faculty(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date DATE,
  type TEXT CHECK (type IN ('Journal', 'Conference', 'Patent')),
  link TEXT
);

-- Row Level Security (RLS) configuration

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lms_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_publications ENABLE ROW LEVEL SECURITY;

-- Creating a generic policy to allow read access for authenticated users 
-- (This can be tightened depending on requirements)
CREATE POLICY "Allow public read access to users" ON public.users FOR SELECT USING (true);
CREATE POLICY "Allow public read access to students" ON public.students FOR SELECT USING (true);
CREATE POLICY "Allow public read access to faculty" ON public.faculty FOR SELECT USING (true);
CREATE POLICY "Allow public read access to lms" ON public.lms_content FOR SELECT USING (true);
CREATE POLICY "Allow public read access to research" ON public.research_publications FOR SELECT USING (true);

-- Create a trigger function that automatically inserts a row into public.users 
-- when a new user signs up via Supabase Auth.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, name, email, role)
  VALUES (
    new.id, 
    COALESCE(new.raw_user_meta_data->>'name', 'Unknown User'), 
    new.email, 
    'student' -- Default to student role, admins update manually
  );
  
  INSERT INTO public.students (id, usn)
  VALUES (
     new.id,
     COALESCE(new.raw_user_meta_data->>'usn', 'PENDING' || new.id)
  );
  
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
