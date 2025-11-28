import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, CheckCircle, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import api from '@/api/axiosConfig';

const TrainModel = () => {
  const navigate = useNavigate();
  const [training, setTraining] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleTrainModel = async () => {
    setTraining(true);
    try {
      const response = await api.post('/train_model');
      toast.success(response.data.message || 'Model trained successfully!');
      setCompleted(true);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to train model');
    } finally {
      setTraining(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-3xl">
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
            <div className="p-3 gradient-primary rounded-xl">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Train Recognition Model</h1>
              <p className="text-muted-foreground">Process training images and build the face recognition model</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-muted rounded-xl p-6 space-y-4">
              <h3 className="font-semibold text-lg">Training Information</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                  <span>The model will analyze all captured student images</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                  <span>This process may take a few minutes depending on the number of students</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                  <span>You need to train the model whenever new students are added</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                  <span>After training, the system will be ready for attendance marking</span>
                </li>
              </ul>
            </div>

            {!completed ? (
              <Button
                onClick={handleTrainModel}
                disabled={training}
                className="w-full h-14 text-lg font-semibold gradient-primary hover:opacity-90"
              >
                {training ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Training Model...
                  </>
                ) : (
                  <>
                    <Brain className="w-5 h-5 mr-2" />
                    Train Now
                  </>
                )}
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2 text-accent font-semibold text-lg p-6 bg-accent/10 rounded-xl">
                  <CheckCircle className="w-6 h-6" />
                  Model trained successfully! System is ready for attendance.
                </div>
                <Button
                  onClick={() => navigate('/take-attendance')}
                  className="w-full h-14 text-lg font-semibold gradient-primary hover:opacity-90"
                >
                  Start Taking Attendance
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TrainModel;
