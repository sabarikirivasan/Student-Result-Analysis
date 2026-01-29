import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { TrendingUp, TrendingDown, Minus, Award, Target, BookOpen } from 'lucide-react';

export default function ResultAnalysis() {
  const { studentProfile, isAuthenticated } = useAuth();
  const [selectedSemester, setSelectedSemester] = useState('all');

  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (!studentProfile) return null;

  const gpaData = studentProfile.results.map((r) => ({
    semester: `Sem ${r.semester}`,
    gpa: r.gpa,
    credits: r.earnedCredits,
  }));

  // Calculate subject-wise strength
  const subjectStrengths: Record<string, number[]> = {};
  studentProfile.results.forEach((result) => {
    result.subjects.forEach((subject) => {
      const category = getSubjectCategory(subject.code);
      if (!subjectStrengths[category]) subjectStrengths[category] = [];
      subjectStrengths[category].push(subject.marks);
    });
  });

  const strengthData = Object.entries(subjectStrengths).map(([category, marks]) => ({
    subject: category,
    score: Math.round(marks.reduce((a, b) => a + b, 0) / marks.length),
    fullMark: 100,
  }));

  const chartConfig = {
    gpa: { label: 'GPA', color: 'hsl(var(--primary))' },
    credits: { label: 'Credits', color: 'hsl(var(--secondary))' },
    score: { label: 'Score', color: 'hsl(var(--primary))' },
  };

  // Get trend indicator
  const getTrend = (current: number, previous: number) => {
    const diff = current - previous;
    if (diff > 0.2) return { icon: TrendingUp, color: 'text-emerald-500', text: 'Improved' };
    if (diff < -0.2) return { icon: TrendingDown, color: 'text-red-500', text: 'Declined' };
    return { icon: Minus, color: 'text-muted-foreground', text: 'Stable' };
  };

  const latestGpa = studentProfile.results[studentProfile.results.length - 1].gpa;
  const previousGpa = studentProfile.results.length > 1
    ? studentProfile.results[studentProfile.results.length - 2].gpa
    : latestGpa;
  const trend = getTrend(latestGpa, previousGpa);

  return (
    <DashboardLayout allowedRoles={['student']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Result Analysis</h1>
          <p className="text-muted-foreground">
            Comprehensive analysis of your academic performance
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current CGPA</p>
                  <p className="text-3xl font-bold">{studentProfile.cgpa.toFixed(2)}</p>
                </div>
                <Award className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Latest GPA</p>
                  <p className="text-3xl font-bold">{latestGpa.toFixed(2)}</p>
                </div>
                <trend.icon className={`h-8 w-8 ${trend.color}`} />
              </div>
              <p className={`text-xs mt-2 ${trend.color}`}>{trend.text} from last semester</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Credits</p>
                  <p className="text-3xl font-bold">
                    {studentProfile.results.reduce((a, r) => a + r.earnedCredits, 0)}
                  </p>
                </div>
                <Target className="h-8 w-8 text-emerald-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Semesters</p>
                  <p className="text-3xl font-bold">{studentProfile.results.length}</p>
                </div>
                <BookOpen className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* GPA Trend */}
          <Card>
            <CardHeader>
              <CardTitle>GPA Progression</CardTitle>
              <CardDescription>Semester-wise GPA trend</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <LineChart data={gpaData}>
                  <XAxis dataKey="semester" axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 10]} axisLine={false} tickLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="gpa"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--primary))', r: 6 }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Subject Strength Radar */}
          <Card>
            <CardHeader>
              <CardTitle>Subject Strength Analysis</CardTitle>
              <CardDescription>Your performance across different domains</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <RadarChart data={strengthData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Semester-wise Results Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle>Semester Results</CardTitle>
                <CardDescription>Detailed marks and grades</CardDescription>
              </div>
              <Tabs value={selectedSemester} onValueChange={setSelectedSemester}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  {studentProfile.results.map((r) => (
                    <TabsTrigger key={r.semester} value={r.semester.toString()}>
                      Sem {r.semester}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            {studentProfile.results
              .filter((r) => selectedSemester === 'all' || r.semester.toString() === selectedSemester)
              .map((result) => (
                <div key={result.semester} className="mb-6 last:mb-0">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold">Semester {result.semester}</h4>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline">GPA: {result.gpa.toFixed(2)}</Badge>
                      <Badge variant="secondary">
                        Credits: {result.earnedCredits}/{result.totalCredits}
                      </Badge>
                    </div>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Code</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead className="text-center">Marks</TableHead>
                        <TableHead className="text-center">Grade</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {result.subjects.map((subject) => (
                        <TableRow key={subject.code}>
                          <TableCell className="font-mono text-sm">{subject.code}</TableCell>
                          <TableCell>{subject.name}</TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <Progress value={subject.marks} className="w-16 h-2" />
                              <span className="text-sm">{subject.marks}%</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="outline">{subject.grade}</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant={subject.status === 'pass' ? 'default' : 'destructive'}>
                              {subject.status === 'pass' ? 'Pass' : 'Fail'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function getSubjectCategory(code: string): string {
  const prefix = code.substring(0, 2);
  const categories: Record<string, string> = {
    MA: 'Mathematics',
    CS: 'Computer Science',
    PH: 'Physics',
    CH: 'Chemistry',
    EC: 'Electronics',
    HS: 'Humanities',
    ES: 'Environmental',
  };
  return categories[prefix] || 'Others';
}
