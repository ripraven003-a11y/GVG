export type Role = 'superadmin' | 'principal' | 'hod' | 'faculty' | 'office_staff' | 'student' | 'parent';

export interface User {
  id: string;
  email: string;
  role: Role;
  name: string;
  avatarUrl?: string;
  departmentId?: string; // For HOD and Faculty
}

export interface Department {
  id: string;
  name: string;
  code: string;
  hodId?: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  departmentId: string;
  durationYears: number;
}

export interface Student {
  id: string;
  registerNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  courseId: string;
  departmentId: string;
  year: number;
  semester: number;
  section: string;
  status: 'active' | 'graduated' | 'suspended';
  avatarUrl?: string;
}

export interface Faculty {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  designation: string;
  departmentId: string;
  avatarUrl?: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  semester: number;
  credits: number;
  departmentId: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  subjectId: string;
  date: string;
  status: 'present' | 'absent' | 'leave' | 'od';
}

export interface MarkRecord {
  id: string;
  examName: string;
  studentId: string;
  subjectId: string;
  marksObtained: number;
  maxMarks: number;
  grade: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  targetRole: 'all' | Role;
  date: string;
  author: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  type: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue';
}
