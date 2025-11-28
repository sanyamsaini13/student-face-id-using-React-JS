import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Calendar, Download } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import api from '@/api/axiosConfig';

interface AttendanceRecord {
  studentId: string;
  name: string;
  rollNo: string;
  time: string;
  status: string;
}

const ViewAttendance = () => {
  const navigate = useNavigate();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/get_attendance?date=${date}`);
      setRecords(response.data.records || []);
      toast.success('Attendance records loaded');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch attendance');
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    if (records.length === 0) {
      toast.error('No records to export');
      return;
    }

    const csvContent = [
      ['Student ID', 'Name', 'Roll No', 'Time', 'Status'],
      ...records.map(r => [r.studentId, r.name, r.rollNo, r.time, r.status])
    ]
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_${date}.csv`;
    a.click();
    toast.success('Attendance exported successfully');
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card className="p-8 shadow-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary rounded-xl">
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">View Attendance Records</h1>
              <p className="text-muted-foreground">Check attendance history by date</p>
            </div>
          </div>

          {/* Date Selector */}
          <div className="flex gap-4 mb-6 flex-wrap">
            <div className="flex-1 min-w-[250px] space-y-2">
              <Label htmlFor="date">Select Date</Label>
              <div className="flex gap-2">
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-12"
                />
                <Button
                  onClick={fetchAttendance}
                  disabled={loading}
                  className="h-12 px-6 gradient-primary hover:opacity-90"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  {loading ? 'Loading...' : 'View'}
                </Button>
              </div>
            </div>
            
            {records.length > 0 && (
              <Button
                onClick={exportToCSV}
                variant="outline"
                className="h-12 self-end"
              >
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            )}
          </div>

          {/* Attendance Table */}
          <div className="border rounded-xl overflow-hidden">
            {records.length === 0 ? (
              <div className="p-12 text-center text-muted-foreground">
                {loading ? 'Loading attendance records...' : 'No attendance records found for this date'}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted">
                    <TableHead className="font-semibold">Student ID</TableHead>
                    <TableHead className="font-semibold">Name</TableHead>
                    <TableHead className="font-semibold">Roll No</TableHead>
                    <TableHead className="font-semibold">Time</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((record, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{record.studentId}</TableCell>
                      <TableCell>{record.name}</TableCell>
                      <TableCell>{record.rollNo}</TableCell>
                      <TableCell>{record.time}</TableCell>
                      <TableCell>
                        <span className="inline-block px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-semibold">
                          {record.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>

          {/* Summary */}
          {records.length > 0 && (
            <div className="mt-6 p-4 bg-muted rounded-xl">
              <p className="text-sm text-muted-foreground">
                Total Students Present: <span className="font-semibold text-foreground">{records.length}</span>
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ViewAttendance;
