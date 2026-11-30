import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://buyvhhqpjdabczwcjdat.supabase.co';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1eXZoaHFwamRhYmN6d2NqZGF0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3NjQ3NTUsImV4cCI6MjA5MjM0MDc1NX0.eM-a8NY7KhFosA17q9n1ZhOCmmoTZ_nObNPQceTrH_U';
const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log('Seeding Database...');
  
  // 1. Insert Users
  const usersToInsert = [
    { id: 'sarah', name: 'Sarah Jenkins', role: 'Admin', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPJ1CIvVbhg4q9Uu7pJEPf9WfkHEVsy0A5RJHtWoarmePIa1-Oa6nOoFRLjViUbCJ4fODzfBEPQxSqmPJh8ng_N5Ul0Y2HaPYVh8Yc4Bw0qXh6f2Xk72mcAYaqbXobKh5B8ac-LLI5BxErHuGyyon5U2I7i0CqH_apoU_qB1reQFqTwRGWPMiJgNGwPyIcsIalgKhx1ugBmY9Aabyx-4Dz6VPOx_8pXDjX9b5qmKXho9hg3JQkXRIBEJLa690dvZid5PlAIVQgNMk' },
    { id: 'marcus', name: 'Marcus Chen', role: 'Member', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRmrpsbMe_DHScrYsMXieBcT3vwN86k-t9AazSzdQECvNDEgFTZaeWmw_0FzxMJEJgoGG3tFAwEKC0cifcGpORFLQr0KPVWDmZTibYsiqP1v3L22EF42BRALrVvcsY9XLNy0Dp04S6wQbADgLLlh-W4iPLLQtNKZCKrvonUuZosy34wekrqBFtMJ0fJL042vJC5NO8QO2dBLNjt81zU5Ilp_h-m-WQmMahDCuhhqmOyBkwbWkBDxUdCxtNMn5RUakfuQI56HXyDOo' },
    { id: 'elena', name: 'Elena Rostova', role: 'Member', avatar: null }
  ];

  const { error: usersError } = await supabase.from('users').upsert(usersToInsert).select();
  if (usersError) console.error('Users error:', usersError);
  else console.log('Users Seeded!');

  // 2. Insert Projects
  const projectsToInsert = [
    {
      id: '11111111-1111-1111-1111-111111111111',
      title: 'Website Redesign',
      description: 'Overhaul the main site UI, modern branding, and responsive design',
      status: 'active'
    },
    {
      id: '22222222-2222-2222-2222-222222222222',
      title: 'Mobile Application v2',
      description: 'Next-generation iOS & Android application with offline support',
      status: 'active'
    },
    {
      id: '33333333-3333-3333-3333-333333333333',
      title: 'Cloud Migration & Security',
      description: 'Transition database cluster and implement enterprise SSO/RLS policies',
      status: 'active'
    }
  ];

  const { error: projError } = await supabase.from('projects').upsert(projectsToInsert).select();
  if (projError) console.error('Projects error:', projError);
  else console.log('Projects Seeded!');

  // 3. Insert Tasks
  const tasksToInsert = [
    {
      id: 'a1111111-1111-1111-1111-111111111111',
      title: 'Design homepage hero mockup',
      description: 'Create high-fidelity Figma mockups for the landing page hero section',
      status: 'todo',
      assignee: 'marcus',
      assignees: ['marcus'],
      project_id: '11111111-1111-1111-1111-111111111111',
      created_by: 'sarah'
    },
    {
      id: 'a2222222-2222-2222-2222-222222222222',
      title: 'Conduct user interview feedback session',
      description: 'Gather insights from early beta testers on mobile navigation',
      status: 'todo',
      assignee: 'elena',
      assignees: ['elena'],
      project_id: '22222222-2222-2222-2222-222222222222',
      created_by: 'sarah'
    },
    {
      id: 'a3333333-3333-3333-3333-333333333333',
      title: 'Implement OAuth 2.0 & Enterprise SSO',
      description: 'Configure Google Workspace and GitHub OAuth login providers',
      status: 'todo',
      assignee: 'sarah',
      assignees: ['sarah'],
      project_id: '33333333-3333-3333-3333-333333333333',
      created_by: 'sarah'
    },
    {
      id: 'b1111111-1111-1111-1111-111111111111',
      title: 'Build responsive Kanban drag-and-drop board',
      description: 'Refine column drop targets and mobile touch event handlers',
      status: 'in_progress',
      assignee: 'marcus',
      assignees: ['marcus', 'sarah'],
      project_id: '11111111-1111-1111-1111-111111111111',
      created_by: 'sarah'
    },
    {
      id: 'b2222222-2222-2222-2222-222222222222',
      title: 'Design dark mode theme tokens in Tailwind',
      description: 'Standardize surface-container and on-surface color palette tokens',
      status: 'in_progress',
      assignee: 'elena',
      assignees: ['elena', 'marcus'],
      project_id: '22222222-2222-2222-2222-222222222222',
      created_by: 'sarah'
    },
    {
      id: 'b3333333-3333-3333-3333-333333333333',
      title: 'Configure Supabase Realtime presence & comments',
      description: 'Subscribe to websocket changes for live task thread messaging',
      status: 'in_progress',
      assignee: 'sarah',
      assignees: ['sarah'],
      project_id: '33333333-3333-3333-3333-333333333333',
      created_by: 'sarah'
    },
    {
      id: 'c1111111-1111-1111-1111-111111111111',
      title: 'Database schema design & migrations',
      description: 'Provision PostgreSQL tables with Row-Level Security policies',
      status: 'done',
      assignee: 'sarah',
      assignees: ['sarah'],
      project_id: '33333333-3333-3333-3333-333333333333',
      created_by: 'sarah'
    },
    {
      id: 'c2222222-2222-2222-2222-222222222222',
      title: 'Configure Vite and Tailwind CSS build pipeline',
      description: 'Optimize build chunks and tree shaking for production',
      status: 'done',
      assignee: 'marcus',
      assignees: ['marcus'],
      project_id: '11111111-1111-1111-1111-111111111111',
      created_by: 'sarah'
    },
    {
      id: 'c3333333-3333-3333-3333-333333333333',
      title: 'Set up end-to-end automated testing suite',
      description: 'Implement Selenium and Puppeteer automated smoke and regression tests',
      status: 'done',
      assignee: 'elena',
      assignees: ['elena'],
      project_id: '22222222-2222-2222-2222-222222222222',
      created_by: 'sarah'
    }
  ];

  const { error: taskError } = await supabase.from('tasks').upsert(tasksToInsert).select();
  if (taskError) console.error('Tasks error:', taskError);
  else console.log('Tasks Seeded!');

  // 4. Insert Comments
  const commentsToInsert = [
    {
      task_id: 'a1111111-1111-1111-1111-111111111111',
      user_id: 'sarah',
      content: 'Marcus, please reference our updated brand guide when designing the hero.',
      comment: 'Marcus, please reference our updated brand guide when designing the hero.'
    },
    {
      task_id: 'a1111111-1111-1111-1111-111111111111',
      user_id: 'marcus',
      content: 'Got it! Working on the initial Figma draft now, will post preview soon.',
      comment: 'Got it! Working on the initial Figma draft now, will post preview soon.'
    },
    {
      task_id: 'b1111111-1111-1111-1111-111111111111',
      user_id: 'sarah',
      content: 'Great progress on the Kanban drag transitions. Let us make sure column drop targets are well defined.',
      comment: 'Great progress on the Kanban drag transitions. Let us make sure column drop targets are well defined.'
    }
  ];

  const { error: commError } = await supabase.from('task_comments').insert(commentsToInsert).select();
  if (commError) console.error('Comments error:', commError);
  else console.log('Comments Seeded!');
}

seed();
