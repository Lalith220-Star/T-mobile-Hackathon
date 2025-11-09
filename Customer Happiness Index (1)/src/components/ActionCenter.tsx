import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle2, Clock, Users, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface Action {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  assignedTo: string;
  dueDate: string;
  impact: string;
  progress: number;
}

interface ActionCenterProps {
  actions: Action[];
  onViewDetails?: (id: string) => void;
}

export function ActionCenter({ actions, onViewDetails }: ActionCenterProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-600 text-white';
      case 'medium': return 'bg-yellow-600 text-white';
      case 'low': return 'bg-green-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'in-progress': return <Clock className="w-4 h-4 text-blue-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-pink-600" />
            Action Center
          </CardTitle>
          <Button variant="outline" size="sm">
            Create Action
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action, index) => (
          <motion.div
            key={action.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {getStatusIcon(action.status)}
                  <p className="text-gray-900">{action.title}</p>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={getPriorityColor(action.priority)}>
                    {action.priority.toUpperCase()}
                  </Badge>
                  <Badge variant="outline">{action.status}</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <Users className="w-4 h-4" />
                <span>{action.assignedTo}</span>
                <span>•</span>
                <span>Due {action.dueDate}</span>
              </div>

              <div className="text-gray-600">
                <p>Expected Impact: {action.impact}</p>
              </div>

              {action.status !== 'completed' && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Progress</span>
                    <span className="text-gray-900">{action.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-pink-600 h-2 rounded-full transition-all"
                      style={{ width: `${action.progress}%` }}
                    />
                  </div>
                </div>
              )}

              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full mt-2"
                onClick={() => onViewDetails?.(action.id)}
              >
                View Details
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}
