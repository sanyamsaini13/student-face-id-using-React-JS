import { UserPlus, Camera, Brain, ScanFace, FileText } from 'lucide-react';
import { DashboardCard } from '@/components/DashboardCard';

const Dashboard = () => {
  const cards = [
    {
      title: 'Register New Student',
      description: 'Add a new student to the system',
      icon: UserPlus,
      to: '/register',
      gradient: false,
    },
    {
      title: 'Capture Training Images',
      description: 'Take photos for face recognition',
      icon: Camera,
      to: '/capture-images',
      gradient: false,
    },
    {
      title: 'Train Model',
      description: 'Train the recognition model',
      icon: Brain,
      to: '/train-model',
      gradient: false,
    },
    {
      title: 'Take Attendance',
      description: 'Mark attendance using face recognition',
      icon: ScanFace,
      to: '/take-attendance',
      gradient: true,
    },
    {
      title: 'View Attendance Records',
      description: 'Check attendance history',
      icon: FileText,
      to: '/view-attendance',
      gradient: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Face Recognition Attendance System
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Automated student attendance monitoring using advanced face recognition technology
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {cards.map((card) => (
            <DashboardCard key={card.to} {...card} />
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center">
          <div className="inline-block p-6 bg-card rounded-2xl shadow-card border">
            <p className="text-sm text-muted-foreground">
              System Status: <span className="text-accent font-semibold">Active</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
