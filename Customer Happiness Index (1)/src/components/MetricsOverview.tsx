import { TrendingUp, TrendingDown, Smile, Frown, Meh, Zap } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';

interface Metric {
  label: string;
  value: number;
  change: number;
  unit?: string;
}

interface MetricsOverviewProps {
  metrics: {
    happinessScore: Metric;
    positiveSentiment: Metric;
    neutralSentiment: Metric;
    negativeSentiment: Metric;
    responseRate: Metric;
    issuesResolved: Metric;
  };
}

export function MetricsOverview({ metrics }: MetricsOverviewProps) {
  const getScoreIcon = (score: number) => {
    if (score >= 80) return <Smile className="w-6 h-6" />;
    if (score >= 60) return <Meh className="w-6 h-6" />;
    return <Frown className="w-6 h-6" />;
  };

  const MetricCard = ({ 
    icon, 
    label, 
    value, 
    change, 
    unit = '', 
    isMain = false 
  }: { 
    icon: React.ReactNode; 
    label: string; 
    value: number; 
    change: number; 
    unit?: string; 
    isMain?: boolean; 
  }) => (
    <Card className={`${isMain ? 'bg-gradient-to-br from-pink-500 to-purple-600 border-0 shadow-lg' : 'shadow-sm'}`}>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className={`${isMain ? 'text-white' : 'text-gray-600'}`}>
            {icon}
          </div>
          <div className="flex items-center gap-1.5">
            {change >= 0 ? (
              <TrendingUp className={`w-3.5 h-3.5 ${isMain ? 'text-white' : 'text-green-600'}`} />
            ) : (
              <TrendingDown className={`w-3.5 h-3.5 ${isMain ? 'text-white' : 'text-red-600'}`} />
            )}
            <span className={`text-sm ${isMain ? 'text-white' : change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {Math.abs(change).toFixed(2)}%
            </span>
          </div>
        </div>
        
        <motion.div
          key={value}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`mb-1 ${isMain ? 'text-white' : 'text-gray-900'}`}
        >
          {value}{unit}
        </motion.div>
        <p className={`text-sm ${isMain ? 'text-pink-100' : 'text-gray-600'}`}>{label}</p>
      </CardContent>
    </Card>
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      <MetricCard
        icon={getScoreIcon(metrics.happinessScore.value)}
        label={metrics.happinessScore.label}
        value={metrics.happinessScore.value}
        change={metrics.happinessScore.change}
        isMain={true}
      />
      <MetricCard
        icon={<Smile className="w-6 h-6" />}
        label={metrics.positiveSentiment.label}
        value={metrics.positiveSentiment.value}
        change={metrics.positiveSentiment.change}
        unit="%"
      />
      <MetricCard
        icon={<Meh className="w-6 h-6" />}
        label={metrics.neutralSentiment.label}
        value={metrics.neutralSentiment.value}
        change={metrics.neutralSentiment.change}
        unit="%"
      />
      <MetricCard
        icon={<Frown className="w-6 h-6" />}
        label={metrics.negativeSentiment.label}
        value={metrics.negativeSentiment.value}
        change={metrics.negativeSentiment.change}
        unit="%"
      />
      <MetricCard
        icon={<Zap className="w-6 h-6" />}
        label={metrics.responseRate.label}
        value={metrics.responseRate.value}
        change={metrics.responseRate.change}
        unit="%"
      />
      <MetricCard
        icon={<Zap className="w-6 h-6" />}
        label={metrics.issuesResolved.label}
        value={metrics.issuesResolved.value}
        change={metrics.issuesResolved.change}
        unit="%"
      />
    </div>
  );
}