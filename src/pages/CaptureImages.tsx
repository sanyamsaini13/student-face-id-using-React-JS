import { useState, useRef, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Webcam from 'react-webcam';
import { ArrowLeft, Camera, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import api from '@/api/axiosConfig';

const CaptureImages = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const webcamRef = useRef<Webcam>(null);
  
  const student = location.state?.student || { name: 'Unknown', rollNo: 'N/A', studentId: 'N/A' };
  
  const [capturing, setCapturing] = useState(false);
  const [capturedCount, setCapturedCount] = useState(0);
  const [completed, setCompleted] = useState(false);
  const totalImages = 50;

  const captureImages = useCallback(async () => {
    if (capturing) return;
    
    setCapturing(true);
    setCapturedCount(0);
    
    const captureInterval = setInterval(async () => {
      if (webcamRef.current) {
        const imageSrc = webcamRef.current.getScreenshot();
        
        if (imageSrc) {
          try {
            // Convert base64 to blob
            const blob = await fetch(imageSrc).then(r => r.blob());
            const formData = new FormData();
            formData.append('image', blob, `${student.studentId}_${Date.now()}.jpg`);
            formData.append('studentId', student.studentId);
            formData.append('name', student.name);
            
            await api.post('/upload_image', formData, {
              headers: { 'Content-Type': 'multipart/form-data' }
            });
            
            setCapturedCount(prev => {
              const newCount = prev + 1;
              if (newCount >= totalImages) {
                clearInterval(captureInterval);
                setCapturing(false);
                setCompleted(true);
                toast.success('All images captured successfully!');
              }
              return newCount;
            });
          } catch (error) {
            console.error('Error uploading image:', error);
            clearInterval(captureInterval);
            setCapturing(false);
            toast.error('Failed to upload image');
          }
        }
      }
    }, 200); // Capture every 200ms
  }, [student, capturing]);

  const progress = (capturedCount / totalImages) * 100;

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-4xl">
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
            <div className="p-3 bg-secondary rounded-xl">
              <Camera className="w-6 h-6 text-secondary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Capture Training Images</h1>
              <p className="text-muted-foreground">Student: {student.name} ({student.rollNo})</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Webcam View */}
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
              {capturing && (
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-semibold flex items-center gap-2 animate-pulse">
                  <div className="w-2 h-2 bg-accent-foreground rounded-full"></div>
                  Capturing...
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-semibold">{capturedCount} / {totalImages} images</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>

            {/* Action Button */}
            {!completed ? (
              <Button
                onClick={captureImages}
                disabled={capturing}
                className="w-full h-14 text-lg font-semibold gradient-primary hover:opacity-90"
              >
                {capturing ? 'Capturing Images...' : 'Start Capturing'}
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2 text-accent font-semibold text-lg">
                  <CheckCircle className="w-6 h-6" />
                  All images captured successfully!
                </div>
                <Button
                  onClick={() => navigate('/train-model')}
                  className="w-full h-14 text-lg font-semibold gradient-primary hover:opacity-90"
                >
                  Proceed to Train Model
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CaptureImages;
