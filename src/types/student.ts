export type UserRole = 'student' | 'faculty' | 'admin';

export interface Subject {
  name: string;
  code: string;
  marks: number;
  maxMarks: number;
  status: 'pass' | 'fail';
  grade: string;
}

export interface SemesterResult {
  semester: number;
  subjects: Subject[];
  gpa: number;
  totalCredits: number;
  earnedCredits: number;
}

export interface Arrear {
  subjectCode: string;
  subjectName: string;
  semester: number;
  attempts: number;
  clearedOn?: string;
  status: 'current' | 'cleared';
}

export interface StudentProfile {
  id: string;
  name: string;
  rollNo: string;
  email: string;
  department: string;
  batch: string;
  currentSemester: number;
  cgpa: number;
  results: SemesterResult[];
  arrears: {
    current: Arrear[];
    history: Arrear[];
  };
}

export interface FacultyProfile {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
}

export interface CareerRecommendation {
  title: string;
  description: string;
  matchScore: number;
  requirements: string[];
  skills: string[];
}

export interface DashboardStats {
  totalStudents: number;
  totalFaculty: number;
  studentsWithArrears: number;
  placementReady: number;
  averageCGPA: number;
  departmentWise: {
    department: string;
    students: number;
    avgCGPA: number;
  }[];
}
