import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
// import { mockDashboardStats, mockStudentsList } from '@/data/mockData';
import {
  Users,
  GraduationCap,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Award,
} from 'lucide-react';

import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/student');
        if (response.ok) {
          const data = await response.json();
          setStudents(data);
        }
      } catch (error) {
        console.error('Error fetching students:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  // Calculate stats dynamically from DB data
  const totalStudents = students.length;
  // Mock faculty count for now as we don't have a faculty DB yet
  const totalFaculty = 42;
  const studentsWithArrears = students.filter(s => s.arrears.current.length > 0).length;
  const averageCGPA = totalStudents > 0
    ? students.reduce((acc, s) => acc + s.cgpa, 0) / totalStudents
    : 0;
  // Simple logic: CGPA > 7.5 is placement ready
  const placementReady = students.filter(s => s.cgpa >= 7.5 && s.arrears.current.length === 0).length;

  // Department wise stats
  const departments = [...new Set(students.map(s => s.department))];
  const departmentData = departments.map(dept => {
    const deptStudents = students.filter(s => s.department === dept);
    const avg = deptStudents.reduce((acc, s) => acc + s.cgpa, 0) / deptStudents.length;
    return {
      department: dept,
      students: deptStudents.length,
      avgCGPA: avg || 0
    };
  });

  const arrearDistribution = [
    { name: 'Clear', value: totalStudents - studentsWithArrears, color: 'hsl(var(--primary))' },
    { name: 'With Arrears', value: studentsWithArrears, color: 'hsl(var(--destructive))' },
  ];

  const placementData = [
    { name: 'Placement Ready', value: placementReady, color: 'hsl(142, 76%, 36%)' },
    { name: 'Not Ready', value: totalStudents - placementReady, color: 'hsl(var(--muted))' },
  ];

  const chartConfig = {
    students: { label: 'Students', color: 'hsl(var(--primary))' },
    avgCGPA: { label: 'Avg CGPA', color: 'hsl(var(--secondary))' },
    value: { label: 'Count', color: 'hsl(var(--primary))' },
  };

  const statCards = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: GraduationCap,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Total Faculty',
      value: totalFaculty,
      icon: Users,
      color: 'text-violet-500',
      bgColor: 'bg-violet-500/10',
    },
    {
      title: 'Students with Arrears',
      value: studentsWithArrears,
      icon: AlertTriangle,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
    {
      title: 'Placement Ready',
      value: placementReady,
      icon: CheckCircle,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Average CGPA',
      value: averageCGPA.toFixed(2),
      icon: Award,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Clear Rate',
      value: totalStudents > 0 ? `${Math.round(((totalStudents - studentsWithArrears) / totalStudents) * 100)}%` : '0%',
      icon: TrendingUp,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
  ];

  return (
    <DashboardLayout allowedRoles={['admin']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of the entire institution's academic performance
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {statCards.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className={`rounded-full ${stat.bgColor} p-3 mb-3`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Department-wise Students */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Department-wise Analysis</CardTitle>
              <CardDescription>Student count and average CGPA by department</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <BarChart data={departmentData}>
                  <XAxis dataKey="department" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="students" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Arrear Distribution Pie */}
          <Card>
            <CardHeader>
              <CardTitle>Arrear Distribution</CardTitle>
              <CardDescription>Students with and without arrears</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <PieChart>
                  <Pie
                    data={arrearDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {arrearDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
              <div className="flex justify-center gap-4 mt-4">
                {arrearDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">
                      {item.name}: {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Department Table */}
        <Card>
          <CardHeader>
            <CardTitle>Department Performance</CardTitle>
            <CardDescription>Detailed breakdown by department</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Department</TableHead>
                  <TableHead className="text-center">Students</TableHead>
                  <TableHead className="text-center">Average CGPA</TableHead>
                  <TableHead className="text-center">Performance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departmentData.map((dept) => (
                  <TableRow key={dept.department}>
                    <TableCell className="font-medium">{dept.department}</TableCell>
                    <TableCell className="text-center">{dept.students}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant={dept.avgCGPA >= 8 ? 'default' : 'secondary'}>
                        {dept.avgCGPA.toFixed(2)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {dept.avgCGPA >= 8 ? (
                        <Badge className="bg-emerald-500">Excellent</Badge>
                      ) : dept.avgCGPA >= 7 ? (
                        <Badge variant="outline">Good</Badge>
                      ) : (
                        <Badge variant="destructive">Needs Improvement</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performers</CardTitle>
            <CardDescription>Students with highest CGPA</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rank</TableHead>
                  <TableHead>Roll No</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead className="text-center">CGPA</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...students]
                  .sort((a, b) => b.cgpa - a.cgpa)
                  .slice(0, 5)
                  .map((student, index) => (
                    <TableRow key={student._id || student.id}>
                      <TableCell>
                        <Badge variant={index === 0 ? 'default' : 'outline'}>
                          #{index + 1}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono">{student.rollNo}</TableCell>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.department}</TableCell>
                      <TableCell className="text-center">
                        <span className="font-bold text-primary">{student.cgpa.toFixed(2)}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        {student.arrears.current.length === 0 ? (
                          <Badge className="bg-emerald-500">Clear</Badge>
                        ) : (
                          <Badge variant="destructive">Arrears</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
