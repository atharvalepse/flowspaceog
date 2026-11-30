-- ==========================================
-- FlowSpace Complete Supabase Database Setup
-- ==========================================

-- 1. Create Users Table
CREATE TABLE IF NOT EXISTS public.users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT DEFAULT 'Member',
    avatar TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Tasks Table
CREATE TABLE IF NOT EXISTS public.tasks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'todo',
    assignee TEXT REFERENCES public.users(id),
    assignees TEXT[] DEFAULT '{}',
    reference_link TEXT,
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    created_by TEXT REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Ensure columns exist if table was already created
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS assignees TEXT[] DEFAULT '{}';
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS reference_link TEXT;

-- 4. Create Task Comments Table
CREATE TABLE IF NOT EXISTS public.task_comments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    task_id UUID REFERENCES public.tasks(id) ON DELETE CASCADE,
    user_id TEXT REFERENCES public.users(id),
    comment TEXT,
    content TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Create Workspace Files Table
CREATE TABLE IF NOT EXISTS public.workspace_files (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    size INTEGER NOT NULL,
    type TEXT NOT NULL,
    url TEXT NOT NULL,
    task_id UUID REFERENCES public.tasks(id) ON DELETE CASCADE,
    uploaded_by TEXT REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.task_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspace_files ENABLE ROW LEVEL SECURITY;

-- Policies for Users
CREATE POLICY "Allow public read users" ON public.users FOR SELECT USING (true);
CREATE POLICY "Allow public insert users" ON public.users FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update users" ON public.users FOR UPDATE USING (true);

-- Policies for Projects
CREATE POLICY "Allow public read projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Allow public insert projects" ON public.projects FOR INSERT WITH CHECK (true);

-- Policies for Tasks
CREATE POLICY "Allow public read tasks" ON public.tasks FOR SELECT USING (true);
CREATE POLICY "Allow public all tasks" ON public.tasks FOR ALL USING (true);

-- Policies for Comments
CREATE POLICY "Allow public read comments" ON public.task_comments FOR SELECT USING (true);
CREATE POLICY "Allow public all comments" ON public.task_comments FOR ALL USING (true);

-- Policies for Files
CREATE POLICY "Enable read access for all users" ON public.workspace_files FOR SELECT USING (true);
CREATE POLICY "Enable insert for authenticated users" ON public.workspace_files FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable delete for all users" ON public.workspace_files FOR DELETE USING (true);

-- Enable Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.task_comments;
ALTER PUBLICATION supabase_realtime ADD TABLE public.workspace_files;

-- 6. Storage Setup
INSERT INTO storage.buckets (id, name, public) VALUES ('workspace', 'workspace', true) ON CONFLICT DO NOTHING;

CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING ( bucket_id = 'workspace' );
CREATE POLICY "Enable upload" ON storage.objects FOR INSERT WITH CHECK ( bucket_id = 'workspace' );
CREATE POLICY "Enable delete" ON storage.objects FOR DELETE USING ( bucket_id = 'workspace' );

-- 7. Seed Initial Data
INSERT INTO public.users (id, name, role, avatar)
VALUES
  ('sarah', 'Sarah Jenkins', 'Admin', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPJ1CIvVbhg4q9Uu7pJEPf9WfkHEVsy0A5RJHtWoarmePIa1-Oa6nOoFRLjViUbCJ4fODzfBEPQxSqmPJh8ng_N5Ul0Y2HaPYVh8Yc4Bw0qXh6f2Xk72mcAYaqbXobKh5B8ac-LLI5BxErHuGyyon5U2I7i0CqH_apoU_qB1reQFqTwRGWPMiJgNGwPyIcsIalgKhx1ugBmY9Aabyx-4Dz6VPOx_8pXDjX9b5qmKXho9hg3JQkXRIBEJLa690dvZid5PlAIVQgNMk'),
  ('marcus', 'Marcus Chen', 'Member', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRmrpsbMe_DHScrYsMXieBcT3vwN86k-t9AazSzdQECvNDEgFTZaeWmw_0FzxMJEJgoGG3tFAwEKC0cifcGpORFLQr0KPVWDmZTibYsiqP1v3L22EF42BRALrVvcsY9XLNy0Dp04S6wQbADgLLlh-W4iPLLQtNKZCKrvonUuZosy34wekrqBFtMJ0fJL042vJC5NO8QO2dBLNjt81zU5Ilp_h-m-WQmMahDCuhhqmOyBkwbWkBDxUdCxtNMn5RUakfuQI56HXyDOo'),
  ('elena', 'Elena Rostova', 'Member', null)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.projects (id, title, description, status)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'Website Redesign', 'Overhaul the main site', 'active')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.tasks (title, description, status, assignee, project_id, created_by)
VALUES
  ('Design new homepage mockup', 'Create figma designs for the new landing page', 'todo', 'marcus', '11111111-1111-1111-1111-111111111111', 'sarah')
ON CONFLICT DO NOTHING;
