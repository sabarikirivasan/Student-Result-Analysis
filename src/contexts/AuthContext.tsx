// ... imports
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserRole, StudentProfile, FacultyProfile } from '@/types/student';
// Remove mock imports

interface AuthContextType {
  isAuthenticated: boolean;
  userRole: UserRole | null;
  studentProfile: StudentProfile | null;
  facultyProfile: FacultyProfile | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [facultyProfile, setFacultyProfile] = useState<FacultyProfile | null>(null);

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    try {
      if (role === 'student') {
        // Correct API call to the new backend
        const sanitizedEmail = email.trim().toLowerCase();

        const response = await fetch('http://localhost:5000/api/student/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: sanitizedEmail, password, role }),
        });

        const data = await response.json();

        if (data.success && data.user) {
          setIsAuthenticated(true);
          setUserRole(role);
          setStudentProfile(data.user);
          return true;
        } else {
          console.error('Login failed:', data.message);
          return false;
        }
      } else {
        // Keep mock login for faculty/admin for now as requested/implied scope is student results
        if (email && password) {
          setIsAuthenticated(true);
          setUserRole(role);
          // setFacultyProfile(mockFaculty); // You might need to re-import mockFaculty if you want to keep this working
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setStudentProfile(null);
    setFacultyProfile(null);
  };

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      userRole,
      studentProfile,
      facultyProfile,
      login,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
