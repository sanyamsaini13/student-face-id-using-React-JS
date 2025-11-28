import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface DashboardCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  to: string;
  gradient?: boolean;
}

export const DashboardCard = ({ title, description, icon: Icon, to, gradient = false }: DashboardCardProps) => {
  return (
    <Link to={to} className="block h-full">
      <Card 
        className={`h-full p-6 shadow-card hover:shadow-hover transition-smooth cursor-pointer border-2 hover:border-primary/30 ${
          gradient ? 'gradient-card' : ''
        }`}
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`p-4 rounded-2xl ${gradient ? 'gradient-primary' : 'bg-primary'}`}>
            <Icon className="w-8 h-8 text-primary-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-card-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
      </Card>
    </Link>
  );
};
