import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam';
import { ArrowLeft, ScanFace, UserCheck } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import api from '@/api/axiosConfig';

interface RecognizedStudent {
  studentId: string;
  name: string;
  rollNo: string;
  time: string;
}

const TakeAttendance = () => {
  const navigate = useNavigate();
  const webcamRef = useRef<Webcam>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [recognizedStudents, setRecognizedStudents] = useState<RecognizedStudent[]>([]);
  const [currentStudent, setCurrentStudent] = useState<RecognizedStudent | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startScanning = () => {
    setIsScanning(true);
    
    intervalRef.current = setInterval(async () => {
      if (webcamRef.current) {
        const imageSrc = webcamRef.current.getScreenshot();
        
        if (imageSrc) {
          try {
            const blob = await fetch(imageSrc).then(r => r.blob());
            const formData = new FormData();
            formData.append('image', blob, `scan_${Date.now()}.jpg`);
            
            const response = await api.post('/recognize_face', formData, {
              headers: { 'Content-Type': 'multipart/form-data' }
            });
            
            if (response.data.recognized && response.data.student) {
              const student = response.data.student;
              setCurrentStudent(student);
              
              // Mark attendance
              await api.post('/mark_attendance', {
                studentId: student.studentId,
                name: student.name,
                rollNo: student.rollNo,
              });
              
              // Add to recognized list if not already present
              setRecognizedStudents(prev => {
                const exists = prev.some(s => s.studentId === student.studentId);
                if (!exists) {
                  toast.success(`Attendance marked for ${student.name}`);
                  return [...prev, { ...student, time: new Date().toLocaleTimeString() }];
                }
                return prev;
              });
            }
          } catch (error) {
            console.error('Recognition error:', error);
          }
        }
      }
    }, 1000); // Scan every second
  };

  const stopScanning = () => {
    setIsScanning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Camera Section */}
          <div className="lg:col-span-2">
            <Card className="p-6 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 gradient-primary rounded-xl">
                  <ScanFace className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Take Attendance</h1>
                  <p className="text-muted-foreground">Real-time face recognition scanning</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Webcam */}
                <div className="relative rounded-2xl overflow-hidden shadow-card bg-muted">
                  <Webcam
                    ref={webcamRef}
                    audio={false}
                    screenshotFormat="image/jpeg"
                    className="w-full"
                    videoConstraints={{
                      width: 1280,
                      height: 720,
                      facingMode: 'user'
                    }}
                  />
                  {isScanning && (
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      <Badge className="bg-accent text-accent-foreground animate-pulse">
                        Scanning...
                      </Badge>
                      {currentStudent && (
                        <div className="bg-card/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border-2 border-accent">
                          <div className="flex items-center gap-2 text-accent font-semibold mb-1">
                            <UserCheck className="w-5 h-5" />
                            Recognized!
                          </div>
                          <p className="font-semibold">{currentStudent.name}</p>
                          <p className="text-sm text-muted-foreground">{currentStudent.rollNo}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Control Button */}
                <Button
                  onClick={isScanning ? stopScanning : startScanning}
                  className={`w-full h-14 text-lg font-semibold ${
                    isScanning ? 'bg-destructive hover:bg-destructive/90' : 'gradient-primary hover:opacity-90'
                  }`}
                >
                  {isScanning ? 'Stop Scanning' : 'Start Scanning'}
                </Button>
              </div>
            </Card>
          </div>

          {/* Attendance List */}
          <div className="lg:col-span-1">
            <Card className="p-6 shadow-card h-full">
              <h2 className="text-2xl font-bold mb-4">Today's Attendance</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {recognizedStudents.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No students scanned yet
                  </p>
                ) : (
                  recognizedStudents.map((student, index) => (
                    <div
                      key={index}
                      className="p-4 bg-accent/10 border border-accent/20 rounded-xl space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-accent" />
                        <span className="font-semibold">{student.name}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{student.rollNo}</p>
                      <p className="text-xs text-muted-foreground">{student.time}</p>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TakeAttendance;
