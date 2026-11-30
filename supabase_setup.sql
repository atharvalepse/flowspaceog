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
  ('11111111-1111-1111-1111-111111111111', 'Website Redesign', 'Overhaul the main site UI, modern branding, and responsive design', 'active'),
  ('22222222-2222-2222-2222-222222222222', 'Mobile Application v2', 'Next-generation iOS & Android application with offline support', 'active'),
  ('33333333-3333-3333-3333-333333333333', 'Cloud Migration & Security', 'Transition database cluster and implement enterprise SSO/RLS policies', 'active')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.tasks (id, title, description, status, assignee, assignees, project_id, created_by)
VALUES
  ('a1111111-1111-1111-1111-111111111111', 'Design homepage hero mockup', 'Create high-fidelity Figma mockups for the landing page hero section', 'todo', 'marcus', ARRAY['marcus'], '11111111-1111-1111-1111-111111111111', 'sarah'),
  ('a2222222-2222-2222-2222-222222222222', 'Conduct user interview feedback session', 'Gather insights from early beta testers on mobile navigation', 'todo', 'elena', ARRAY['elena'], '22222222-2222-2222-2222-222222222222', 'sarah'),
  ('a3333333-3333-3333-3333-333333333333', 'Implement OAuth 2.0 & Enterprise SSO', 'Configure Google Workspace and GitHub OAuth login providers', 'todo', 'sarah', ARRAY['sarah'], '33333333-3333-3333-3333-333333333333', 'sarah'),
  ('b1111111-1111-1111-1111-111111111111', 'Build responsive Kanban drag-and-drop board', 'Refine column drop targets and mobile touch event handlers', 'in_progress', 'marcus', ARRAY['marcus', 'sarah'], '11111111-1111-1111-1111-111111111111', 'sarah'),
  ('b2222222-2222-2222-2222-222222222222', 'Design dark mode theme tokens in Tailwind', 'Standardize surface-container and on-surface color palette tokens', 'in_progress', 'elena', ARRAY['elena', 'marcus'], '22222222-2222-2222-2222-222222222222', 'sarah'),
  ('b3333333-3333-3333-3333-333333333333', 'Configure Supabase Realtime presence & comments', 'Subscribe to websocket changes for live task thread messaging', 'in_progress', 'sarah', ARRAY['sarah'], '33333333-3333-3333-3333-333333333333', 'sarah'),
  ('c1111111-1111-1111-1111-111111111111', 'Database schema design & migrations', 'Provision PostgreSQL tables with Row-Level Security policies', 'done', 'sarah', ARRAY['sarah'], '33333333-3333-3333-3333-333333333333', 'sarah'),
  ('c2222222-2222-2222-2222-222222222222', 'Configure Vite and Tailwind CSS build pipeline', 'Optimize build chunks and tree shaking for production', 'done', 'marcus', ARRAY['marcus'], '11111111-1111-1111-1111-111111111111', 'sarah'),
  ('c3333333-3333-3333-3333-333333333333', 'Set up end-to-end automated testing suite', 'Implement Selenium and Puppeteer automated smoke and regression tests', 'done', 'elena', ARRAY['elena'], '22222222-2222-2222-2222-222222222222', 'sarah')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.task_comments (task_id, user_id, content, comment)
VALUES
  ('a1111111-1111-1111-1111-111111111111', 'sarah', 'Marcus, please reference our updated brand guide when designing the hero.', 'Marcus, please reference our updated brand guide when designing the hero.'),
  ('a1111111-1111-1111-1111-111111111111', 'marcus', 'Got it! Working on the initial Figma draft now, will post preview soon.', 'Got it! Working on the initial Figma draft now, will post preview soon.'),
  ('b1111111-1111-1111-1111-111111111111', 'sarah', 'Great progress on the Kanban drag transitions. Let us make sure column drop targets are well defined.', 'Great progress on the Kanban drag transitions. Let us make sure column drop targets are well defined.')
ON CONFLICT DO NOTHING;
