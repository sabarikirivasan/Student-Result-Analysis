import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, CheckCircle, Clock, History, XCircle } from 'lucide-react';

export default function ArrearHistory() {
  const { studentProfile, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (!studentProfile) return null;

  const { current, history } = studentProfile.arrears;
  const totalArrears = current.length + history.length;

  return (
    <DashboardLayout allowedRoles={['student']}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Arrear History</h1>
          <p className="text-muted-foreground">
            Track your arrears and clearance history
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Arrears</p>
                  <p className="text-3xl font-bold">{current.length}</p>
                </div>
                <div className={`rounded-full p-3 ${current.length === 0 ? 'bg-emerald-500/10' : 'bg-amber-500/10'}`}>
                  {current.length === 0 ? (
                    <CheckCircle className="h-6 w-6 text-emerald-500" />
                  ) : (
                    <AlertTriangle className="h-6 w-6 text-amber-500" />
                  )}
                </div>
              </div>
              {current.length === 0 && (
                <p className="text-xs text-emerald-600 mt-2">All clear! Great job! 🎉</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Cleared Arrears</p>
                  <p className="text-3xl font-bold">{history.length}</p>
                </div>
                <div className="rounded-full bg-emerald-500/10 p-3">
                  <CheckCircle className="h-6 w-6 text-emerald-500" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Attempts</p>
                  <p className="text-3xl font-bold">
                    {[...current, ...history].reduce((a, b) => a + b.attempts, 0)}
                  </p>
                </div>
                <div className="rounded-full bg-blue-500/10 p-3">
                  <History className="h-6 w-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="current" className="space-y-4">
          <TabsList>
            <TabsTrigger value="current">Current Arrears</TabsTrigger>
            <TabsTrigger value="history">History of Arrears</TabsTrigger>
          </TabsList>

          <TabsContent value="current">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  <CardTitle>Current Arrears</CardTitle>
                </div>
                <CardDescription>
                  {current.length === 0
                    ? 'You have no pending arrears'
                    : `You have ${current.length} pending arrear${current.length > 1 ? 's' : ''}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {current.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="rounded-full bg-emerald-500/10 p-4 mb-4">
                      <CheckCircle className="h-10 w-10 text-emerald-500" />
                    </div>
                    <h3 className="text-lg font-semibold">No Current Arrears!</h3>
                    <p className="text-muted-foreground max-w-sm">
                      Congratulations! You have cleared all your subjects. Keep up the great work!
                    </p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Subject Code</TableHead>
                        <TableHead>Subject Name</TableHead>
                        <TableHead className="text-center">Semester</TableHead>
                        <TableHead className="text-center">Attempts</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {current.map((arrear) => (
                        <TableRow key={`${arrear.subjectCode}-${arrear.semester}`}>
                          <TableCell className="font-mono">{arrear.subjectCode}</TableCell>
                          <TableCell>{arrear.subjectName}</TableCell>
                          <TableCell className="text-center">
                            <Badge variant="outline">Sem {arrear.semester}</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="secondary">{arrear.attempts}</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="destructive" className="gap-1">
                              <Clock className="h-3 w-3" />
                              Pending
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            {/* Tips Section - Only show in current tab if there are arrears */}
            {current.length > 0 && (
              <Card className="mt-6 border-amber-200 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-950/20">
                <CardHeader>
                  <CardTitle className="text-amber-700 dark:text-amber-400">Tips for Clearing Arrears</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-amber-700 dark:text-amber-300">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">•</span>
                      Focus on one subject at a time for better concentration
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">•</span>
                      Review previous exam papers to understand the pattern
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">•</span>
                      Seek help from faculty during office hours
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">•</span>
                      Join study groups with peers who cleared the subject
                    </li>
                  </ul>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <History className="h-5 w-5 text-muted-foreground" />
                  <CardTitle>Clearance History</CardTitle>
                </div>
                <CardDescription>
                  Previously cleared arrears
                </CardDescription>
              </CardHeader>
              <CardContent>
                {history.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="rounded-full bg-muted p-4 mb-4">
                      <History className="h-10 w-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold">No History</h3>
                    <p className="text-muted-foreground max-w-sm">
                      You've never had any arrears. Perfect track record!
                    </p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Subject Code</TableHead>
                        <TableHead>Subject Name</TableHead>
                        <TableHead className="text-center">Semester</TableHead>
                        <TableHead className="text-center">Attempts</TableHead>
                        <TableHead className="text-center">Cleared On</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {history.map((arrear) => (
                        <TableRow key={`${arrear.subjectCode}-${arrear.semester}-cleared`}>
                          <TableCell className="font-mono">{arrear.subjectCode}</TableCell>
                          <TableCell>{arrear.subjectName}</TableCell>
                          <TableCell className="text-center">
                            <Badge variant="outline">Sem {arrear.semester}</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="secondary">{arrear.attempts}</Badge>
                          </TableCell>
                          <TableCell className="text-center text-sm text-muted-foreground">
                            {arrear.clearedOn ? new Date(arrear.clearedOn).toLocaleDateString() : '-'}
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="default" className="gap-1 bg-emerald-500">
                              <CheckCircle className="h-3 w-3" />
                              Cleared
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
