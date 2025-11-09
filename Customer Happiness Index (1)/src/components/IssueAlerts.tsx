import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { AlertTriangle, AlertCircle, Info, Bell } from 'lucide-react';
import { motion } from 'motion/react';

interface Alert {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  region: string;
  timestamp: string;
}

interface IssueAlertsProps {
  alerts: Alert[];
}

export function IssueAlerts({ alerts }: IssueAlertsProps) {
  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          icon: <AlertCircle className="w-4 h-4" />,
          color: 'bg-red-50 border-red-200 text-red-900',
          dotColor: 'bg-red-500'
        };
      case 'warning':
        return {
          icon: <AlertTriangle className="w-4 h-4" />,
          color: 'bg-yellow-50 border-yellow-200 text-yellow-900',
          dotColor: 'bg-yellow-500'
        };
      case 'info':
        return {
          icon: <Info className="w-4 h-4" />,
          color: 'bg-blue-50 border-blue-200 text-blue-900',
          dotColor: 'bg-blue-500'
        };
      default:
        return {
          icon: <Info className="w-4 h-4" />,
          color: 'bg-gray-50 border-gray-200 text-gray-900',
          dotColor: 'bg-gray-500'
        };
    }
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-pink-600" />
          Active Alerts
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        {alerts.map((alert) => {
          const config = getSeverityConfig(alert.severity);
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3 rounded-lg border ${config.color}`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full ${config.dotColor} mt-1.5`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm mb-1">{alert.title}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{alert.description}</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <span>{alert.region}</span>
                    <span>•</span>
                    <span>{alert.timestamp}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}