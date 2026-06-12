import type { Department, Course, Student, Faculty, Subject, Notice } from '../types';

export const mockUsers = [
  { id: 'u1', email: 'admin@gvg.edu', role: 'superadmin', name: 'System Administrator' },
  { id: 'u2', email: 'principal@gvg.edu', role: 'principal', name: 'Dr. Sarah Connor' },
  { id: 'u3', email: 'hod.cs@gvg.edu', role: 'hod', name: 'Prof. Alan Turing', departmentId: 'd1' },
  { id: 'u4', email: 'faculty.cs@gvg.edu', role: 'faculty', name: 'Dr. Grace Hopper', departmentId: 'd1' },
  { id: 'u5', email: 'student1@gvg.edu', role: 'student', name: 'Alice Smith' },
  { id: 'u6', email: 'parent1@gvg.edu', role: 'parent', name: 'Bob Smith' },
];

export const mockDepartments: Department[] = [
  { id: 'd1', name: 'Computer Science', code: 'CS', hodId: 'u3' },
  { id: 'd2', name: 'Mathematics', code: 'MATH' },
  { id: 'd3', name: 'Commerce', code: 'BCOM' },
];

export const mockCourses: Course[] = [
  { id: 'c1', name: 'B.Sc Computer Science', code: 'BSC-CS', departmentId: 'd1', durationYears: 3 },
  { id: 'c2', name: 'B.Sc Mathematics', code: 'BSC-MATH', departmentId: 'd2', durationYears: 3 },
];

export const mockStudents: Student[] = [
  {
    id: 's1',
    registerNumber: '23CS101',
    firstName: 'Alice',
    lastName: 'Smith',
    email: 'student1@gvg.edu',
    courseId: 'c1',
    departmentId: 'd1',
    year: 1,
    semester: 1,
    section: 'A',
    status: 'active',
  },
  {
    id: 's2',
    registerNumber: '23CS102',
    firstName: 'Charlie',
    lastName: 'Brown',
    email: 'charlie@gvg.edu',
    courseId: 'c1',
    departmentId: 'd1',
    year: 1,
    semester: 1,
    section: 'A',
    status: 'active',
  },
];

export const mockFaculty: Faculty[] = [
  {
    id: 'f1',
    employeeId: 'EMP1001',
    name: 'Dr. Grace Hopper',
    email: 'faculty.cs@gvg.edu',
    designation: 'Assistant Professor',
    departmentId: 'd1',
  },
  {
    id: 'f2',
    employeeId: 'EMP1002',
    name: 'Prof. Alan Turing',
    email: 'hod.cs@gvg.edu',
    designation: 'Head of Department',
    departmentId: 'd1',
  },
];

export const mockNotices: Notice[] = [
  {
    id: 'n1',
    title: 'Semester Exams Timetable Published',
    content: 'The timetable for the upcoming semester examinations has been published on the portal. Students are advised to check their respective dashboards.',
    targetRole: 'all',
    date: '2024-03-01T10:00:00Z',
    author: 'Admin',
  },
  {
    id: 'n2',
    title: 'Faculty Meeting',
    content: 'A mandatory faculty meeting is scheduled for tomorrow at 3 PM in the main auditorium.',
    targetRole: 'faculty',
    date: '2024-03-02T10:00:00Z',
    author: 'Principal',
  },
];
