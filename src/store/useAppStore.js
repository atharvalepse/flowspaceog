import { create } from 'zustand';
import { supabase } from '../lib/supabase';

// Mock authentication state using Supabase user records
const DEFAULT_USERS = [
  { 
    id: 'sarah', 
    name: 'Sarah Jenkins', 
    role: 'Admin', 
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPJ1CIvVbhg4q9Uu7pJEPf9WfkHEVsy0A5RJHtWoarmePIa1-Oa6nOoFRLjViUbCJ4fODzfBEPQxSqmPJh8ng_N5Ul0Y2HaPYVh8Yc4Bw0qXh6f2Xk72mcAYaqbXobKh5B8ac-LLI5BxErHuGyyon5U2I7i0CqH_apoU_qB1reQFqTwRGWPMiJgNGwPyIcsIalgKhx1ugBmY9Aabyx-4Dz6VPOx_8pXDjX9b5qmKXho9hg3JQkXRIBEJLa690dvZid5PlAIVQgNMk' 
  },
  { 
    id: 'marcus', 
    name: 'Marcus Chen', 
    role: 'Member', 
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRmrpsbMe_DHScrYsMXieBcT3vwN86k-t9AazSzdQECvNDEgFTZaeWmw_0FzxMJEJgoGG3tFAwEKC0cifcGpORFLQr0KPVWDmZTibYsiqP1v3L22EF42BRALrVvcsY9XLNy0Dp04S6wQbADgLLlh-W4iPLLQtNKZCKrvonUuZosy34wekrqBFtMJ0fJL042vJC5NO8QO2dBLNjt81zU5Ilp_h-m-WQmMahDCuhhqmOyBkwbWkBDxUdCxtNMn5RUakfuQI56HXyDOo' 
  },
  { 
    id: 'elena', 
    name: 'Elena Rostova', 
    role: 'Member', 
    avatar: null 
  }
];

const DEFAULT_PROJECTS = [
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

const DEFAULT_TASKS = [
  // To Do
  {
    id: 'task-101',
    title: 'Design homepage hero mockup',
    description: 'Create high-fidelity Figma mockups for the landing page hero section',
    status: 'todo',
    assignees: ['marcus'],
    assignee: 'marcus',
    project_id: '11111111-1111-1111-1111-111111111111',
    created_by: 'sarah',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'task-102',
    title: 'Conduct user interview feedback session',
    description: 'Gather insights from early beta testers on mobile navigation',
    status: 'todo',
    assignees: ['elena'],
    assignee: 'elena',
    project_id: '22222222-2222-2222-2222-222222222222',
    created_by: 'sarah',
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'task-103',
    title: 'Implement OAuth 2.0 & Enterprise SSO',
    description: 'Configure Google Workspace and GitHub OAuth login providers',
    status: 'todo',
    assignees: ['sarah'],
    assignee: 'sarah',
    project_id: '33333333-3333-3333-3333-333333333333',
    created_by: 'sarah',
    created_at: new Date(Date.now() - 43200000).toISOString()
  },
  // In Progress
  {
    id: 'task-201',
    title: 'Build responsive Kanban drag-and-drop board',
    description: 'Refine column drop targets and mobile touch event handlers',
    status: 'in_progress',
    assignees: ['marcus', 'sarah'],
    assignee: 'marcus',
    project_id: '11111111-1111-1111-1111-111111111111',
    created_by: 'sarah',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: 'task-202',
    title: 'Design dark mode theme tokens in Tailwind',
    description: 'Standardize surface-container and on-surface color palette tokens',
    status: 'in_progress',
    assignees: ['elena', 'marcus'],
    assignee: 'elena',
    project_id: '22222222-2222-2222-2222-222222222222',
    created_by: 'sarah',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'task-203',
    title: 'Configure Supabase Realtime presence & comments',
    description: 'Subscribe to websocket changes for live task thread messaging',
    status: 'in_progress',
    assignees: ['sarah'],
    assignee: 'sarah',
    project_id: '33333333-3333-3333-3333-333333333333',
    created_by: 'sarah',
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  // Done
  {
    id: 'task-301',
    title: 'Database schema design & migrations',
    description: 'Provision PostgreSQL tables with Row-Level Security policies',
    status: 'done',
    assignees: ['sarah'],
    assignee: 'sarah',
    project_id: '33333333-3333-3333-3333-333333333333',
    created_by: 'sarah',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString()
  },
  {
    id: 'task-302',
    title: 'Configure Vite and Tailwind CSS build pipeline',
    description: 'Optimize build chunks and tree shaking for production',
    status: 'done',
    assignees: ['marcus'],
    assignee: 'marcus',
    project_id: '11111111-1111-1111-1111-111111111111',
    created_by: 'sarah',
    created_at: new Date(Date.now() - 86400000 * 4).toISOString()
  },
  {
    id: 'task-303',
    title: 'Set up end-to-end automated testing suite',
    description: 'Implement Selenium and Puppeteer automated smoke and regression tests',
    status: 'done',
    assignees: ['elena'],
    assignee: 'elena',
    project_id: '22222222-2222-2222-2222-222222222222',
    created_by: 'sarah',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString()
  }
];

const DEFAULT_COMMENTS = [
  {
    id: 'comment-1',
    task_id: 'task-101',
    user_id: 'sarah',
    content: 'Marcus, please reference our updated brand guide when designing the hero.',
    created_at: new Date(Date.now() - 86400000).toISOString(),
    users: DEFAULT_USERS[0]
  },
  {
    id: 'comment-2',
    task_id: 'task-101',
    user_id: 'marcus',
    content: 'Got it! Working on the initial Figma draft now, will post preview soon.',
    created_at: new Date(Date.now() - 43200000).toISOString(),
    users: DEFAULT_USERS[1]
  },
  {
    id: 'comment-3',
    task_id: 'task-201',
    user_id: 'sarah',
    content: 'Great progress on the Kanban drag transitions. Let\'s make sure column drop targets are well defined.',
    created_at: new Date(Date.now() - 21600000).toISOString(),
    users: DEFAULT_USERS[0]
  }
];

export const useAppStore = create((set, get) => ({
  // Initialization state
  isLoading: true,
  isRealtimeSetup: false,
  currentUser: (() => {
    try {
      return JSON.parse(localStorage.getItem('flowspace_user') || 'null');
    } catch (e) {
      return null;
    }
  })(),
  readReceipts: {}, // { taskId: latestCommentId } (local fallback)
  presenceState: {}, // Supabase Presence State
  presenceChannel: null,
  
  markThreadRead: (taskId, commentId) => {
    set(state => ({
      readReceipts: { ...state.readReceipts, [taskId]: commentId }
    }));
  },

  login: (email, password) => {
    // Dummy login matching email prefix to ID (sarah@flowspace.com -> id 'sarah')
    if (password === 'password123') {
      const id = email.split('@')[0];
      const user = get().users.find(u => u.id.toLowerCase() === id.toLowerCase());
      if (user) {
        try {
          localStorage.setItem('flowspace_user', JSON.stringify(user));
        } catch (e) {}
        set({ currentUser: user });
        const { presenceChannel } = get();
        if (presenceChannel) {
          presenceChannel.track({
            user_id: user.id,
            typing: false,
            typing_task: null,
            read_receipts: {}
          });
        }
        return true;
      }
    }
    return false;
  },

  logout: () => {
    try {
      localStorage.removeItem('flowspace_user');
    } catch (e) {}
    set({ currentUser: null, readReceipts: {} });
  },

  // Profile Settings
  updateProfile: async (updates) => {
    const current = get().currentUser;
    if (!current) return;
    
    // Optimistic update
    const updatedUser = { ...current, ...updates };
    set({ currentUser: updatedUser });
    set((state) => ({
      users: state.users.map(u => u.id === current.id ? updatedUser : u)
    }));

    // Try persisting
    await supabase.from('users').update(updates).eq('id', current.id);
  },

  // Theme State
  isDarkMode: localStorage.getItem('flowspace_theme') === 'dark',
  toggleTheme: () => {
    const newTheme = !get().isDarkMode;
    localStorage.setItem('flowspace_theme', newTheme ? 'dark' : 'light');
    if (newTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    set({ isDarkMode: newTheme });
  },

  
  // UI State
  isNewEntryOpen: false,
  openNewEntry: () => set({ isNewEntryOpen: true }),
  closeNewEntry: () => set({ isNewEntryOpen: false }),

  isOnboardingOpen: !localStorage.getItem('flowspace_onboarded'),
  openOnboarding: () => set({ isOnboardingOpen: true }),
  closeOnboarding: () => {
    localStorage.setItem('flowspace_onboarded', 'true');
    set({ isOnboardingOpen: false });
  },

  // Data State
  projects: DEFAULT_PROJECTS,
  tasks: DEFAULT_TASKS,
  users: DEFAULT_USERS,
  comments: DEFAULT_COMMENTS,
  files: [],

  // --- ASYNC ACTIONS --- //

  // Load everything
  fetchAll: async () => {
    set({ isLoading: true });
    
    // We fetch files separately with error handling so it doesn't crash the app 
    // if the user hasn't run the SQL setup script yet.
    let filesData = [];
    try {
      const { data, error } = await supabase.from('workspace_files').select('*');
      if (!error && data) {
        filesData = data;
      }
    } catch (e) {
      console.warn("Could not fetch files. SQL script might not be run yet.", e);
    }

    let fetchedUsers = DEFAULT_USERS;
    let fetchedProjects = DEFAULT_PROJECTS;
    let fetchedTasks = DEFAULT_TASKS;
    let fetchedComments = DEFAULT_COMMENTS;

    try {
      const [usersRes, projectsRes, tasksRes, commentsRes] = await Promise.all([
        supabase.from('users').select('*'),
        supabase.from('projects').select('*'),
        supabase.from('tasks').select('*'),
        supabase.from('task_comments').select('*, users(*)')
      ]);

      if (usersRes?.data && usersRes.data.length > 0) {
        fetchedUsers = usersRes.data;
      }
      if (projectsRes?.data && projectsRes.data.length > 0) fetchedProjects = projectsRes.data;
      if (tasksRes?.data && tasksRes.data.length > 0) fetchedTasks = tasksRes.data;
      if (commentsRes?.data && commentsRes.data.length > 0) fetchedComments = commentsRes.data;
    } catch (err) {
      console.warn("Failed fetching from Supabase, using local defaults:", err);
    }

    set({ 
      users: fetchedUsers, 
      projects: fetchedProjects, 
      tasks: fetchedTasks,
      comments: fetchedComments,
      files: filesData,
      isLoading: false 
    });
  },

  // Setup Realtime connections
  setupRealtime: () => {
    if (get().isRealtimeSetup) return;

    // Remove existing channel if it exists (fixes Vite HMR crashes)
    const existingChannel = supabase.getChannels().find(c => c.topic === 'realtime:realtime_workspace');
    if (existingChannel) {
      supabase.removeChannel(existingChannel);
    }
    
    const existingPresence = supabase.getChannels().find(c => c.topic === 'realtime:room_presence');
    if (existingPresence) {
      supabase.removeChannel(existingPresence);
    }

    // Primary: WebSockets Listener
    const channel = supabase.channel('realtime_workspace');

    channel
      .on('postgres_changes', { event: '*', schema: 'public', table: 'task_comments' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          const newComment = payload.new;
          const currentComments = get().comments;
          if (!currentComments.find(c => c.id === newComment.id)) {
            const userObj = get().users.find(u => u.id === newComment.user_id);
            set((state) => ({ comments: [...state.comments, { ...newComment, users: userObj }] }));
          }
        } else if (payload.eventType === 'DELETE') {
          const deletedId = payload.old.id;
          set((state) => ({ comments: state.comments.filter(c => c.id !== deletedId) }));
        } else if (payload.eventType === 'UPDATE') {
          const updatedComment = payload.new;
          set((state) => ({
            comments: state.comments.map(c => c.id === updatedComment.id ? { ...c, content: updatedComment.content } : c)
          }));
        }
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'workspace_files' }, (payload) => {
        const newFile = payload.new;
        const currentFiles = get().files;
        if (!currentFiles.find(f => f.id === newFile.id)) {
          set((state) => ({ files: [...state.files, newFile] }));
        }
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'workspace_files' }, (payload) => {
        const deletedId = payload.old.id;
        set((state) => ({ files: state.files.filter(f => f.id !== deletedId) }));
      })
      .subscribe();

    // Presence Listener
    const presenceChannel = supabase.channel('room_presence');
    presenceChannel
      .on('presence', { event: 'sync' }, () => {
        const state = presenceChannel.presenceState();
        set({ presenceState: state });
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          const user = get().currentUser;
          if (user) {
            await presenceChannel.track({
              user_id: user.id,
              typing: false,
              typing_task: null,
              read_receipts: {}
            });
          }
        }
      });

    // Fallback: Silent Auto-Polyfill Background Polling (Runs every 7 seconds)
    // Guarantee delivery even if Supabase Realtime Table publication is disabled
    setInterval(async () => {
      const { data: latest } = await supabase.from('task_comments').select('*, users(*)').order('created_at', { ascending: false }).limit(20);
      if (latest) {
        const currentIds = new Set(get().comments.map(c => c.id));
        const missing = latest.filter(c => !currentIds.has(c.id)).reverse();
        if (missing.length > 0) set(state => ({ comments: [...state.comments, ...missing] }));
      }
    }, 7000);
      
    set({ isRealtimeSetup: true, presenceChannel });
  },

  // Presence Actions
  setTyping: async (taskId, isTyping) => {
    const { presenceChannel, currentUser, presenceState } = get();
    if (!presenceChannel || !currentUser) return;
    
    // Get my current state so we don't overwrite read receipts (presence keys are connection UUIDs)
    const myStateArr = Object.values(presenceState).find(arr => arr[0]?.user_id === currentUser.id);
    const myState = myStateArr ? myStateArr[0] : { read_receipts: {} };
    
    await presenceChannel.track({
      ...myState,
      user_id: currentUser.id,
      typing: isTyping,
      typing_task: isTyping ? taskId : null
    });
  },

  updateReadReceipt: async (taskId, commentId) => {
    const { presenceChannel, currentUser, presenceState } = get();
    if (!presenceChannel || !currentUser) return;

    const myStateArr = Object.values(presenceState).find(arr => arr[0]?.user_id === currentUser.id);
    const myState = myStateArr ? myStateArr[0] : { typing: false, typing_task: null, read_receipts: {} };
    
    // Only update if it actually changed
    const currentReadId = myState.read_receipts[taskId || 'global'];
    if (currentReadId === commentId) return;

    const newReceipts = { ...myState.read_receipts, [taskId || 'global']: commentId };

    await presenceChannel.track({
      ...myState,
      user_id: currentUser.id,
      read_receipts: newReceipts
    });
  },

  // Projects
  addProject: async (project) => {
    const tempId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : ('proj_' + Date.now());
    const newProject = {
      id: tempId,
      title: project.title,
      description: project.description || '',
      status: project.status || 'active',
      created_at: new Date().toISOString()
    };
    // Optimistic update
    set((state) => ({ projects: [...state.projects, newProject] }));

    try {
      const dbPayload = {
        title: newProject.title,
        description: newProject.description,
        status: newProject.status
      };
      const { data, error } = await supabase.from('projects').insert([dbPayload]).select();
      if (!error && data && data[0]) {
        set((state) => ({
          projects: state.projects.map(p => p.id === tempId ? { ...newProject, ...data[0] } : p)
        }));
      } else if (error) {
        console.warn("Project sync to Supabase warning:", error);
      }
    } catch (err) {
      console.warn("Project sync network error:", err);
    }
  },

  // Tasks
  addTask: async (task) => {
    const currentUserId = get().currentUser?.id || 'sarah';
    const tempId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : ('task_' + Date.now());
    const newTask = {
      id: tempId,
      ...task,
      assignees: Array.isArray(task.assignees) ? task.assignees : (task.assignee ? [task.assignee] : []),
      status: task.status || 'todo',
      created_by: currentUserId,
      created_at: new Date().toISOString()
    };
    // Optimistic UI update so the task appears instantly on the Kanban board
    set((state) => ({ tasks: [...state.tasks, newTask] }));

    try {
      // Build DB payload compatible with both legacy 'assignee' column and modern 'assignees' array
      const dbPayload = {
        title: newTask.title,
        description: newTask.description || '',
        status: newTask.status,
        project_id: newTask.project_id || null,
        created_by: newTask.created_by,
        assignee: newTask.assignees.length > 0 ? newTask.assignees[0] : null
      };
      // Include array and reference link if supported by backend schema
      if (newTask.assignees) dbPayload.assignees = newTask.assignees;
      if (newTask.reference_link) dbPayload.reference_link = newTask.reference_link;

      const { data, error } = await supabase.from('tasks').insert([dbPayload]).select();
      if (!error && data && data[0]) {
        set((state) => ({
          tasks: state.tasks.map(t => t.id === tempId ? { ...newTask, ...data[0] } : t)
        }));
      } else if (error) {
        console.warn("Task sync to Supabase warning (task preserved locally):", error);
      }
    } catch (err) {
      console.warn("Task sync network error (task preserved locally):", err);
    }
  },

  updateTaskStatus: async (taskId, newStatus) => {
    // Optimistic update
    set((state) => ({
      tasks: state.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
    }));
    await supabase.from('tasks').update({ status: newStatus }).eq('id', taskId);
  },

  // Comments
  addComment: async (taskId, content) => {
    const newComment = {
      task_id: taskId,
      user_id: get().currentUser?.id,
      content
    };
    const { data, error } = await supabase.from('task_comments').insert([newComment]).select();
    if (!error && data) {
      // Small hack to attach user obj
      const userObj = get().users.find(u => u.id === get().currentUser?.id);
      const inserted = { ...data[0], users: userObj };
      set((state) => ({ comments: [...state.comments, inserted] }));
    }
  },

  deleteComment: async (commentId) => {
    // Optimistic Update
    set((state) => ({ comments: state.comments.filter(c => c.id !== commentId) }));
    await supabase.from('task_comments').delete().eq('id', commentId);
  },

  editComment: async (commentId, newContent) => {
    // Check if it already has (edited), if not append it
    const finalContent = newContent.includes('\n(edited)') ? newContent : newContent + '\n(edited)';
    
    // Optimistic Update
    set((state) => ({
      comments: state.comments.map(c => c.id === commentId ? { ...c, content: finalContent } : c)
    }));
    await supabase.from('task_comments').update({ content: finalContent }).eq('id', commentId);
  },

  // Files
  uploadFile: async (file, taskId) => {
    // 1. Upload to Supabase Storage
    const fileName = `${Date.now()}_${file.name}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('workspace')
      .upload(fileName, file);

    if (uploadError) {
      console.error("Storage upload error:", uploadError);
      return { error: uploadError };
    }

    // 2. Get Public URL
    const { data: urlData } = supabase.storage
      .from('workspace')
      .getPublicUrl(fileName);

    // 3. Save Metadata to DB
    const newFileEntry = {
      name: file.name,
      size: file.size,
      type: file.type,
      url: urlData.publicUrl,
      task_id: taskId || null,
      uploaded_by: get().currentUser?.id
    };

    const { data: dbData, error: dbError } = await supabase.from('workspace_files').insert([newFileEntry]).select();
    
    if (dbError) {
      console.error("DB insert error:", dbError);
      return { error: dbError };
    }

    if (dbData) {
      set((state) => ({ files: [...state.files, dbData[0]] }));
      return { data: dbData[0] };
    }
  },

  deleteFile: async (fileId) => {
    // We only delete from DB here for simplicity; Storage deletion could be added via Edge Function or Admin
    const { error } = await supabase.from('workspace_files').delete().eq('id', fileId);
    if (!error) {
      set((state) => ({ files: state.files.filter(f => f.id !== fileId) }));
    }
  }
}));

