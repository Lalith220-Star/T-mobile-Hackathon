import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Brain, Sparkles, Target, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';

interface Insight {
  id: string;
  type: 'prediction' | 'recommendation' | 'opportunity' | 'risk';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  confidence: number;
  action?: string;
}

interface AIInsightsProps {
  insights: Insight[];
}

export function AIInsights({ insights }: AIInsightsProps) {
  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'prediction':
        return { icon: <Brain className="w-5 h-5" />, color: 'text-purple-600', bg: 'bg-purple-50' };
      case 'recommendation':
        return { icon: <Target className="w-5 h-5" />, color: 'text-blue-600', bg: 'bg-blue-50' };
      case 'opportunity':
        return { icon: <TrendingUp className="w-5 h-5" />, color: 'text-green-600', bg: 'bg-green-50' };
      case 'risk':
        return { icon: <Sparkles className="w-5 h-5" />, color: 'text-orange-600', bg: 'bg-orange-50' };
      default:
        return { icon: <Brain className="w-5 h-5" />, color: 'text-gray-600', bg: 'bg-gray-50' };
    }
  };

  const getImpactBadge = (impact: string) => {
    const colors = {
      high: 'bg-red-600 text-white',
      medium: 'bg-yellow-600 text-white',
      low: 'bg-green-600 text-white'
    };
    return colors[impact as keyof typeof colors];
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          AI-Powered Insights & Predictions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight, index) => {
          const config = getTypeConfig(insight.type);
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border ${config.bg} border-gray-200`}
            >
              <div className="flex items-start gap-3">
                <div className={config.color}>{config.icon}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-gray-900">{insight.title}</p>
                    <div className="flex items-center gap-2">
                      <Badge className={getImpactBadge(insight.impact)}>
                        {insight.impact.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-2">{insight.description}</p>
                  {insight.action && (
                    <div className="flex items-center gap-2 mt-3 p-2 bg-white rounded border border-gray-200">
                      <Target className="w-4 h-4 text-pink-600" />
                      <p className="text-pink-700">
                        {insight.action}
                      </p>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full transition-all"
                        style={{ width: `${insight.confidence}%` }}
                      />
                    </div>
                    <span className="text-gray-500">{insight.confidence}% confident</span>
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
