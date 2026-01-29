import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { GraduationCap, BookOpen, AlertTriangle, TrendingUp, Award } from 'lucide-react';

export default function StudentDashboard() {
  const { studentProfile, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (!studentProfile) return null;

  const gpaData = studentProfile.results.map((r) => ({
    semester: `Sem ${r.semester}`,
    gpa: r.gpa,
  }));

  const stats = [
    {
      title: 'Current CGPA',
      value: studentProfile.cgpa.toFixed(2),
      icon: Award,
      description: 'Cumulative Grade Point Average',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Current Semester',
      value: studentProfile.currentSemester,
      icon: BookOpen,
      description: `${studentProfile.batch}`,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Current Arrears',
      value: studentProfile.arrears.current.length,
      icon: AlertTriangle,
      description: studentProfile.arrears.current.length === 0 ? 'All clear!' : 'Subjects pending',
      color: studentProfile.arrears.current.length === 0 ? 'text-emerald-500' : 'text-amber-500',
      bgColor: studentProfile.arrears.current.length === 0 ? 'bg-emerald-500/10' : 'bg-amber-500/10',
    },
    {
      title: 'Cleared Arrears',
      value: studentProfile.arrears.history.length,
      icon: TrendingUp,
      description: 'Successfully cleared',
      color: 'text-violet-500',
      bgColor: 'bg-violet-500/10',
    },
  ];

  const latestResult = studentProfile.results[studentProfile.results.length - 1];

  const chartConfig = {
    gpa: {
      label: 'GPA',
      color: 'hsl(var(--primary))',
    },
  };

  return (
    <DashboardLayout allowedRoles={['student']}>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, {studentProfile.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-muted-foreground">
              {studentProfile.rollNo} • {studentProfile.department}
            </p>
          </div>
          <Badge variant="outline" className="w-fit text-sm">
            <GraduationCap className="mr-2 h-4 w-4" />
            Semester {studentProfile.currentSemester}
          </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* GPA Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle>GPA Trend</CardTitle>
              <CardDescription>Your semester-wise performance</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[250px]">
                <AreaChart data={gpaData}>
                  <defs>
                    <linearGradient id="gpaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="semester" axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 10]} axisLine={false} tickLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="gpa"
                    stroke="hsl(var(--primary))"
                    fill="url(#gpaGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Latest Semester Results */}
          <Card>
            <CardHeader>
              <CardTitle>Semester {latestResult.semester} Results</CardTitle>
              <CardDescription>
                GPA: {latestResult.gpa.toFixed(2)} • Credits: {latestResult.earnedCredits}/{latestResult.totalCredits}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {latestResult.subjects.slice(0, 4).map((subject) => (
                <div key={subject.code} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium truncate max-w-[200px]">{subject.name}</span>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={subject.status === 'pass' ? 'default' : 'destructive'}
                        className="text-xs"
                      >
                        {subject.grade}
                      </Badge>
                      <span className="text-muted-foreground">{subject.marks}%</span>
                    </div>
                  </div>
                  <Progress value={subject.marks} className="h-2" />
                </div>
              ))}
              {latestResult.subjects.length > 4 && (
                <p className="text-sm text-muted-foreground text-center">
                  +{latestResult.subjects.length - 4} more subjects
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <a
                href="/student/results"
                className="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-accent"
              >
                <div className="rounded-lg bg-primary/10 p-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">View Results</p>
                  <p className="text-sm text-muted-foreground">Detailed analysis</p>
                </div>
              </a>
              <a
                href="/student/arrears"
                className="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-accent"
              >
                <div className="rounded-lg bg-amber-500/10 p-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                </div>
                <div>
                  <p className="font-medium">Arrear History</p>
                  <p className="text-sm text-muted-foreground">Track & manage</p>
                </div>
              </a>
              <a
                href="/student/career"
                className="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-accent"
              >
                <div className="rounded-lg bg-emerald-500/10 p-2">
                  <TrendingUp className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <p className="font-medium">Career Guide</p>
                  <p className="text-sm text-muted-foreground">Get recommendations</p>
                </div>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
