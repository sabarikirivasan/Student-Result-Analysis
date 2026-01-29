import { StudentProfile, FacultyProfile, DashboardStats, CareerRecommendation } from '@/types/student';

export const mockStudent: StudentProfile = {
  id: '1',
  name: 'Rahul Kumar',
  rollNo: 'CS2021001',
  email: 'rahul.kumar@university.edu',
  department: 'Computer Science',
  batch: '2021-2025',
  currentSemester: 6,
  cgpa: 8.2,
  results: [
    {
      semester: 1,
      gpa: 7.8,
      totalCredits: 24,
      earnedCredits: 24,
      subjects: [
        { name: 'Engineering Mathematics I', code: 'MA101', marks: 72, maxMarks: 100, status: 'pass', grade: 'B+' },
        { name: 'Engineering Physics', code: 'PH101', marks: 68, maxMarks: 100, status: 'pass', grade: 'B' },
        { name: 'Programming in C', code: 'CS101', marks: 85, maxMarks: 100, status: 'pass', grade: 'A' },
        { name: 'Engineering Chemistry', code: 'CH101', marks: 75, maxMarks: 100, status: 'pass', grade: 'B+' },
        { name: 'Communication Skills', code: 'HS101', marks: 80, maxMarks: 100, status: 'pass', grade: 'A-' },
      ],
    },
    {
      semester: 2,
      gpa: 8.0,
      totalCredits: 24,
      earnedCredits: 24,
      subjects: [
        { name: 'Engineering Mathematics II', code: 'MA102', marks: 78, maxMarks: 100, status: 'pass', grade: 'B+' },
        { name: 'Data Structures', code: 'CS102', marks: 88, maxMarks: 100, status: 'pass', grade: 'A' },
        { name: 'Digital Electronics', code: 'EC101', marks: 70, maxMarks: 100, status: 'pass', grade: 'B' },
        { name: 'Object Oriented Programming', code: 'CS103', marks: 82, maxMarks: 100, status: 'pass', grade: 'A-' },
        { name: 'Environmental Science', code: 'ES101', marks: 76, maxMarks: 100, status: 'pass', grade: 'B+' },
      ],
    },
    {
      semester: 3,
      gpa: 8.4,
      totalCredits: 24,
      earnedCredits: 24,
      subjects: [
        { name: 'Discrete Mathematics', code: 'MA201', marks: 82, maxMarks: 100, status: 'pass', grade: 'A-' },
        { name: 'Database Management', code: 'CS201', marks: 90, maxMarks: 100, status: 'pass', grade: 'A+' },
        { name: 'Computer Organization', code: 'CS202', marks: 75, maxMarks: 100, status: 'pass', grade: 'B+' },
        { name: 'Operating Systems', code: 'CS203', marks: 85, maxMarks: 100, status: 'pass', grade: 'A' },
        { name: 'Software Engineering', code: 'CS204', marks: 88, maxMarks: 100, status: 'pass', grade: 'A' },
      ],
    },
    {
      semester: 4,
      gpa: 7.6,
      totalCredits: 24,
      earnedCredits: 21,
      subjects: [
        { name: 'Theory of Computation', code: 'CS301', marks: 65, maxMarks: 100, status: 'pass', grade: 'C+' },
        { name: 'Computer Networks', code: 'CS302', marks: 72, maxMarks: 100, status: 'pass', grade: 'B' },
        { name: 'Design & Analysis of Algorithms', code: 'CS303', marks: 35, maxMarks: 100, status: 'fail', grade: 'F' },
        { name: 'Web Technologies', code: 'CS304', marks: 92, maxMarks: 100, status: 'pass', grade: 'A+' },
        { name: 'Microprocessors', code: 'CS305', marks: 78, maxMarks: 100, status: 'pass', grade: 'B+' },
      ],
    },
    {
      semester: 5,
      gpa: 8.6,
      totalCredits: 24,
      earnedCredits: 24,
      subjects: [
        { name: 'Machine Learning', code: 'CS401', marks: 88, maxMarks: 100, status: 'pass', grade: 'A' },
        { name: 'Compiler Design', code: 'CS402', marks: 82, maxMarks: 100, status: 'pass', grade: 'A-' },
        { name: 'Cloud Computing', code: 'CS403', marks: 90, maxMarks: 100, status: 'pass', grade: 'A+' },
        { name: 'Information Security', code: 'CS404', marks: 85, maxMarks: 100, status: 'pass', grade: 'A' },
        { name: 'Design & Analysis of Algorithms', code: 'CS303', marks: 72, maxMarks: 100, status: 'pass', grade: 'B' },
      ],
    },
  ],
  arrears: {
    current: [],
    history: [
      {
        subjectCode: 'CS303',
        subjectName: 'Design & Analysis of Algorithms',
        semester: 4,
        attempts: 2,
        clearedOn: '2024-06-15',
        status: 'cleared',
      },
    ],
  },
};

export const mockFaculty: FacultyProfile = {
  id: '1',
  name: 'Dr. Priya Sharma',
  email: 'priya.sharma@university.edu',
  department: 'Computer Science',
  designation: 'Associate Professor',
};

export const mockStudentsList: StudentProfile[] = [
  mockStudent,
  {
    ...mockStudent,
    id: '2',
    name: 'Anitha Rao',
    rollNo: 'CS2021002',
    email: 'anitha.rao@university.edu',
    cgpa: 9.1,
    arrears: { current: [], history: [] },
  },
  {
    ...mockStudent,
    id: '3',
    name: 'Vijay Prakash',
    rollNo: 'CS2021003',
    email: 'vijay.prakash@university.edu',
    cgpa: 7.4,
    arrears: {
      current: [
        { subjectCode: 'MA201', subjectName: 'Discrete Mathematics', semester: 3, attempts: 1, status: 'current' },
      ],
      history: [],
    },
  },
  {
    ...mockStudent,
    id: '4',
    name: 'Sneha Patel',
    rollNo: 'CS2021004',
    email: 'sneha.patel@university.edu',
    cgpa: 8.8,
    arrears: { current: [], history: [] },
  },
];

export const mockDashboardStats: DashboardStats = {
  totalStudents: 450,
  totalFaculty: 32,
  studentsWithArrears: 45,
  placementReady: 280,
  averageCGPA: 7.8,
  departmentWise: [
    { department: 'Computer Science', students: 120, avgCGPA: 8.1 },
    { department: 'Electronics', students: 100, avgCGPA: 7.6 },
    { department: 'Mechanical', students: 110, avgCGPA: 7.4 },
    { department: 'Civil', students: 120, avgCGPA: 7.9 },
  ],
};

export const mockCareerRecommendations: CareerRecommendation[] = [
  {
    title: 'Software Developer',
    description: 'Build and maintain software applications using modern technologies',
    matchScore: 92,
    requirements: ['CGPA > 7.5', 'Strong in Programming', 'No current arrears'],
    skills: ['JavaScript', 'Python', 'React', 'Node.js', 'SQL'],
  },
  {
    title: 'Data Analyst',
    description: 'Analyze data to help businesses make informed decisions',
    matchScore: 85,
    requirements: ['CGPA > 7.0', 'Strong in Mathematics', 'Good analytical skills'],
    skills: ['Python', 'SQL', 'Tableau', 'Statistics', 'Excel'],
  },
  {
    title: 'Cloud Engineer',
    description: 'Design and manage cloud infrastructure and services',
    matchScore: 88,
    requirements: ['CGPA > 7.5', 'Strong in Networks', 'Cloud Computing knowledge'],
    skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Linux'],
  },
  {
    title: 'Machine Learning Engineer',
    description: 'Develop AI/ML models and deploy them in production',
    matchScore: 78,
    requirements: ['CGPA > 8.0', 'Strong in ML', 'Mathematics proficiency'],
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Statistics', 'Deep Learning'],
  },
];

export const getCareerSuggestions = (cgpa: number, arrearCount: number): CareerRecommendation[] => {
  if (cgpa >= 8.5 && arrearCount === 0) {
    return mockCareerRecommendations;
  } else if (cgpa >= 7.5 && arrearCount <= 1) {
    return mockCareerRecommendations.filter(c => c.matchScore >= 80);
  } else if (cgpa >= 6.5) {
    return mockCareerRecommendations.filter(c => c.matchScore >= 70);
  }
  return [
    {
      title: 'Skill Development Program',
      description: 'Focus on clearing arrears and building technical skills',
      matchScore: 60,
      requirements: ['Complete pending arrears', 'Improve CGPA'],
      skills: ['Focus on weak subjects', 'Practice coding', 'Take online courses'],
    },
  ];
};
