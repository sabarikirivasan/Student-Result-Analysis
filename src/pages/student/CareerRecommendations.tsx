import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { getCareerSuggestions } from '@/data/mockData';
import { Briefcase, CheckCircle, Star, TrendingUp, BookOpen, Code, Database, Cloud, Cpu } from 'lucide-react';

export default function CareerRecommendations() {
  const { studentProfile, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (!studentProfile) return null;

  const currentArrears = studentProfile.arrears.current.length;
  const recommendations = getCareerSuggestions(studentProfile.cgpa, currentArrears);

  // Calculate placement readiness
  const placementScore = calculatePlacementScore(studentProfile.cgpa, currentArrears);

  const careerIcons: Record<string, React.ReactNode> = {
    'Software Developer': <Code className="h-6 w-6" />,
    'Data Analyst': <Database className="h-6 w-6" />,
    'Cloud Engineer': <Cloud className="h-6 w-6" />,
    'Machine Learning Engineer': <Cpu className="h-6 w-6" />,
    'Skill Development Program': <BookOpen className="h-6 w-6" />,
  };

  return (
    <DashboardLayout allowedRoles={['student']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Career Recommendations</h1>
          <p className="text-muted-foreground">
            Personalized career paths based on your academic performance
          </p>
        </div>

        {/* Profile Summary */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Your CGPA</p>
                <p className="text-4xl font-bold text-primary">{studentProfile.cgpa.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {studentProfile.cgpa >= 8.5 ? 'Excellent' : studentProfile.cgpa >= 7.5 ? 'Good' : 'Average'}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Current Arrears</p>
                <p className="text-4xl font-bold">{currentArrears}</p>
                <p className={`text-xs mt-2 ${currentArrears === 0 ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {currentArrears === 0 ? 'All Clear!' : 'Needs Attention'}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Placement Ready</p>
                <div className="relative pt-2">
                  <Progress value={placementScore} className="h-3" />
                  <p className="text-2xl font-bold mt-2">{placementScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Career Recommendations */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Recommended Careers
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {recommendations.map((career, index) => (
              <Card key={career.title} className="relative overflow-hidden">
                {index === 0 && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-medium rounded-bl-lg">
                    Best Match
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        {careerIcons[career.title] || <Briefcase className="h-6 w-6" />}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{career.title}</CardTitle>
                        <CardDescription className="mt-1">{career.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Match Score */}
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Match Score</span>
                      <span className="font-medium">{career.matchScore}%</span>
                    </div>
                    <Progress value={career.matchScore} className="h-2" />
                  </div>

                  {/* Requirements */}
                  <div>
                    <p className="text-sm font-medium mb-2">Requirements</p>
                    <div className="flex flex-wrap gap-2">
                      {career.requirements.map((req) => (
                        <Badge key={req} variant="outline" className="text-xs">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {req}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <p className="text-sm font-medium mb-2">Key Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {career.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Career Path Advice */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Next Steps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <h4 className="font-medium">To Improve Your Profile:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {currentArrears > 0 && (
                    <li className="flex items-start gap-2">
                      <span className="text-amber-500">•</span>
                      Clear your {currentArrears} pending arrear{currentArrears > 1 ? 's' : ''} first
                    </li>
                  )}
                  {studentProfile.cgpa < 8 && (
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      Focus on improving your CGPA above 8.0
                    </li>
                  )}
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500">•</span>
                    Build projects to showcase your skills
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-violet-500">•</span>
                    Get certifications in your area of interest
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium">Recommended Resources:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Star className="h-4 w-4 text-amber-500 mt-0.5" />
                    LeetCode / HackerRank for coding practice
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-4 w-4 text-amber-500 mt-0.5" />
                    Coursera / Udemy for certifications
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-4 w-4 text-amber-500 mt-0.5" />
                    GitHub for building portfolio
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="h-4 w-4 text-amber-500 mt-0.5" />
                    LinkedIn for networking
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function calculatePlacementScore(cgpa: number, arrears: number): number {
  let score = 0;

  // CGPA contribution (max 60 points)
  score += Math.min((cgpa / 10) * 60, 60);

  // No arrears bonus (max 30 points)
  if (arrears === 0) {
    score += 30;
  } else if (arrears <= 2) {
    score += 15;
  }

  // Base score (10 points)
  score += 10;

  return Math.round(Math.min(score, 100));
}
