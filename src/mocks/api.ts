import { mockUsers, mockStudents, mockFaculty, mockDepartments, mockNotices } from './db';
import type { User } from '../types';

// Simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  auth: {
    login: async (email: string): Promise<User | null> => {
      await delay(800);
      const user = mockUsers.find((u) => u.email === email);
      if (!user) throw new Error('Invalid credentials');
      return user as User;
    },
  },
  students: {
    getAll: async () => {
      await delay(500);
      return mockStudents;
    },
    getById: async (id: string) => {
      await delay(300);
      return mockStudents.find(s => s.id === id);
    }
  },
  faculty: {
    getAll: async () => {
      await delay(500);
      return mockFaculty;
    }
  },
  dashboard: {
    getAdminStats: async () => {
      await delay(600);
      return {
        totalStudents: mockStudents.length + 5400, // mock large numbers
        totalFaculty: mockFaculty.length + 310,
        departments: mockDepartments.length,
        attendancePercent: 92.5,
      };
    }
  },
  notices: {
    getAll: async () => {
      await delay(400);
      return mockNotices;
    }
  }
};
