import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import api from '@/api/axiosConfig';

const RegisterStudent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    studentId: '',
    email: '',
    phone: '',
    department: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.rollNo || !formData.studentId) {
      toast.error('Please fill all required fields');
      return;
    }

    setLoading(true);
    try {
      // Transform camelCase to snake_case for backend
      const payload = {
        student_id: formData.studentId,
        name: formData.name,
        roll_no: formData.rollNo,
        email: formData.email || undefined,
        phone: formData.phone || undefined,
        department: formData.department || undefined,
      };

      console.log('Sending payload:', payload); // Debug log
      
      const response = await api.post('/register_student', payload);
      
      console.log('Response:', response.data); // Debug log
      
      toast.success('Student registered successfully!');
      
      // Navigate to capture images page with student data
      setTimeout(() => {
        navigate('/capture-images', { 
          state: { 
            student: {
              studentId: formData.studentId,
              name: formData.name,
              rollNo: formData.rollNo
            }
          } 
        });
      }, 1000);
      
    } catch (error: any) {
      console.error('Registration error:', error); // Debug log
      
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Failed to register student';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-2xl">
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
              <UserPlus className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Register New Student</h1>
              <p className="text-muted-foreground">Add student information to the system</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">
                Student Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-12"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="studentId">
                Student ID <span className="text-destructive">*</span>
              </Label>
              <Input
                id="studentId"
                type="text"
                placeholder="e.g., STU001"
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                className="h-12"
                required
              />
              <p className="text-xs text-muted-foreground">
                Unique identifier for the student
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rollNo">
                Roll Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="rollNo"
                type="text"
                placeholder="e.g., 2024001"
                value={formData.rollNo}
                onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                className="h-12"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone (Optional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="1234567890"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="h-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="department">Department (Optional)</Label>
              <Input
                id="department"
                type="text"
                placeholder="e.g., Computer Science"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="h-12"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-lg font-semibold gradient-primary hover:opacity-90"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  Registering...
                </>
              ) : (
                'Register & Capture Images'
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default RegisterStudent;