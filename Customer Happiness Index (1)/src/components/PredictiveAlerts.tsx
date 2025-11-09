import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Brain, TrendingUp, Users, AlertCircle, Clock, Target, X, CheckCircle, Calendar, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { useState } from 'react';
import { toast } from 'sonner';

interface PredictiveAlert {
  id: string;
  type: 'churn' | 'issue_escalation' | 'opportunity' | 'network';
  title: string;
  prediction: string;
  probability: number;
  timeframe: string;
  impact: {
    customers: number;
    revenue?: number;
  };
  preventionActions: string[];
  currentTrend: number;
}

interface PredictiveAlertsProps {
  alerts: PredictiveAlert[];
}

export function PredictiveAlerts({ alerts }: PredictiveAlertsProps) {
  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'churn':
        return {
          icon: <Users className="w-5 h-5" />,
          color: 'bg-red-50 border-red-200 text-red-900',
          badge: 'bg-red-600 text-white'
        };
      case 'issue_escalation':
        return {
          icon: <AlertCircle className="w-5 h-5" />,
          color: 'bg-orange-50 border-orange-200 text-orange-900',
          badge: 'bg-orange-600 text-white'
        };
      case 'opportunity':
        return {
          icon: <TrendingUp className="w-5 h-5" />,
          color: 'bg-green-50 border-green-200 text-green-900',
          badge: 'bg-green-600 text-white'
        };
      case 'network':
        return {
          icon: <Target className="w-5 h-5" />,
          color: 'bg-blue-50 border-blue-200 text-blue-900',
          badge: 'bg-blue-600 text-white'
        };
      default:
        return {
          icon: <Brain className="w-5 h-5" />,
          color: 'bg-gray-50 border-gray-200 text-gray-900',
          badge: 'bg-gray-600 text-white'
        };
    }
  };

  const getProbabilityColor = (prob: number) => {
    if (prob >= 80) return 'text-red-600';
    if (prob >= 60) return 'text-orange-600';
    return 'text-yellow-600';
  };

  const [selectedAlert, setSelectedAlert] = useState<PredictiveAlert | null>(null);

  const handleViewDetails = (alert: PredictiveAlert) => {
    setSelectedAlert(alert);
  };

  const handleCloseDialog = () => {
    setSelectedAlert(null);
  };

  const handleCreateActionPlan = (alert: PredictiveAlert) => {
    toast.success(`Action plan created for ${alert.title}`);
    handleCloseDialog();
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-pink-600" />
              Predictive Intelligence
            </CardTitle>
            <p className="text-gray-500 mt-1">AI predictions for the next 24-48 hours</p>
          </div>
          <Badge className="bg-purple-600 text-white">
            {alerts.length} Predictions
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        {alerts.map((alert, index) => {
          const config = getTypeConfig(alert.type);
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border-2 ${config.color}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  {config.icon}
                  <div>
                    <h4 className="mb-1">{alert.title}</h4>
                    <p className="text-sm text-gray-700">{alert.prediction}</p>
                  </div>
                </div>
                <Badge className={config.badge}>
                  {alert.type.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>

              {/* Probability and Timeframe */}
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Probability</span>
                    <span className={`text-sm ${getProbabilityColor(alert.probability)}`}>
                      {alert.probability}%
                    </span>
                  </div>
                  <Progress value={alert.probability} className="h-2" />
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-xs text-gray-600">Timeframe</p>
                    <p className="text-sm text-gray-900">{alert.timeframe}</p>
                  </div>
                </div>
              </div>

              {/* Impact */}
              <div className="p-3 bg-white rounded-lg mb-3">
                <p className="text-xs text-gray-600 mb-2">Predicted Impact</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-gray-900">
                      {alert.impact.customers.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-600">Customers Affected</p>
                  </div>
                  {alert.impact.revenue && (
                    <div>
                      <p className="text-gray-900">
                        ${(alert.impact.revenue / 1000000).toFixed(2)}M
                      </p>
                      <p className="text-xs text-gray-600">Revenue at Risk</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Prevention Actions */}
              <div className="mb-3">
                <p className="text-sm text-gray-700 mb-2">Preventive Actions:</p>
                <ul className="space-y-1">
                  {alert.preventionActions.map((action, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-pink-600 mt-1">•</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewDetails(alert)}>
                  View Details
                </Button>
                <Button size="sm" className="flex-1 bg-pink-600 hover:bg-pink-700" onClick={() => handleCreateActionPlan(alert)}>
                  Create Action Plan
                </Button>
              </div>
            </motion.div>
          );
        })}

        {/* Overall Trend Indicator */}
        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-5 h-5 text-purple-600" />
            <p className="text-purple-900">AI Confidence Level</p>
          </div>
          <p className="text-sm text-purple-700">
            Based on historical patterns and current trends, prediction accuracy is at 87%. 
            The system has analyzed {(Math.random() * 50000 + 50000).toFixed(0)} data points 
            in the last 24 hours.
          </p>
        </div>
      </CardContent>

      {/* Dialog for Alert Details */}
      {selectedAlert && (
        <Dialog open={true} onOpenChange={handleCloseDialog}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-pink-600" />
                {selectedAlert.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-gray-500">
                {selectedAlert.prediction}
              </DialogDescription>
            </DialogHeader>
            <CardContent className="pt-0 space-y-4">
              {/* Probability and Timeframe */}
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Probability</span>
                    <span className={`text-sm ${getProbabilityColor(selectedAlert.probability)}`}>
                      {selectedAlert.probability}%
                    </span>
                  </div>
                  <Progress value={selectedAlert.probability} className="h-2" />
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-xs text-gray-600">Timeframe</p>
                    <p className="text-sm text-gray-900">{selectedAlert.timeframe}</p>
                  </div>
                </div>
              </div>

              {/* Impact */}
              <div className="p-3 bg-white rounded-lg mb-3">
                <p className="text-xs text-gray-600 mb-2">Predicted Impact</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-gray-900">
                      {selectedAlert.impact.customers.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-600">Customers Affected</p>
                  </div>
                  {selectedAlert.impact.revenue && (
                    <div>
                      <p className="text-gray-900">
                        ${(selectedAlert.impact.revenue / 1000000).toFixed(2)}M
                      </p>
                      <p className="text-xs text-gray-600">Revenue at Risk</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Prevention Actions */}
              <div className="mb-3">
                <p className="text-sm text-gray-700 mb-2">Preventive Actions:</p>
                <ul className="space-y-1">
                  {selectedAlert.preventionActions.map((action, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-pink-600 mt-1">•</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={handleCloseDialog}>
                  Close
                </Button>
                <Button size="sm" className="flex-1 bg-pink-600 hover:bg-pink-700" onClick={() => handleCreateActionPlan(selectedAlert)}>
                  Create Action Plan
                </Button>
              </div>
            </CardContent>
          </DialogContent>
        </Dialog>
      )}
    </Card>
  );
}