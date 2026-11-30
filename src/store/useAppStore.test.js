import { describe, it, expect, beforeEach, beforeAll } from 'vitest';

// Mock localStorage for Node environment
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = value.toString(); },
    clear: () => { store = {}; }
  };
})();
globalThis.localStorage = localStorageMock;

let useAppStore;

beforeAll(async () => {
  const mod = await import('./useAppStore');
  useAppStore = mod.useAppStore;
});

describe('FlowSpace Login & Auth Service', () => {
  beforeEach(() => {
    useAppStore.getState().logout();
  });

  it('should successfully log in with valid admin credentials (sarah@flowspace.com)', () => {
    const success = useAppStore.getState().login('sarah@flowspace.com', 'password123');
    expect(success).toBe(true);
    expect(useAppStore.getState().currentUser?.id).toBe('sarah');
    expect(useAppStore.getState().currentUser?.role).toBe('Admin');
  });

  it('should successfully log in with valid member credentials (marcus@flowspace.com)', () => {
    const success = useAppStore.getState().login('marcus@flowspace.com', 'password123');
    expect(success).toBe(true);
    expect(useAppStore.getState().currentUser?.id).toBe('marcus');
  });

  it('should fail login with wrong password', () => {
    const success = useAppStore.getState().login('sarah@flowspace.com', 'wrongpassword');
    expect(success).toBe(false);
    expect(useAppStore.getState().currentUser).toBeNull();
  });

  it('should fail login with unknown user', () => {
    const success = useAppStore.getState().login('nonexistent@flowspace.com', 'password123');
    expect(success).toBe(false);
    expect(useAppStore.getState().currentUser).toBeNull();
  });

  it('should log out properly', () => {
    useAppStore.getState().login('sarah@flowspace.com', 'password123');
    expect(useAppStore.getState().currentUser).not.toBeNull();
    useAppStore.getState().logout();
    expect(useAppStore.getState().currentUser).toBeNull();
  });

  it('should successfully create a task with optimistic state update', async () => {
    useAppStore.getState().login('sarah@flowspace.com', 'password123');
    await useAppStore.getState().addTask({
      title: 'Deploy New Dashboard Feature',
      status: 'todo',
      assignees: ['sarah', 'marcus'],
      reference_link: 'https://github.com'
    });
    const tasks = useAppStore.getState().tasks;
    const task = tasks.find(t => t.title === 'Deploy New Dashboard Feature');
    expect(task).toBeDefined();
    expect(task?.status).toBe('todo');
    expect(task?.created_by).toBe('sarah');
    expect(task?.assignees).toContain('sarah');
  });
});
