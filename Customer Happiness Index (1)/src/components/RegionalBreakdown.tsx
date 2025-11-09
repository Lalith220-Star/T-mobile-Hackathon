import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MapPin, TrendingUp, TrendingDown } from 'lucide-react';
import { Progress } from './ui/progress';

interface Region {
  name: string;
  happinessScore: number;
  change: number;
  totalFeedback: number;
  topIssue?: string;
}

interface RegionalBreakdownProps {
  regions: Region[];
}

export function RegionalBreakdown({ regions }: RegionalBreakdownProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-pink-600" />
          Regional Performance
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {regions.map((region) => (
            <div key={region.name} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-gray-900">{region.name}</p>
                  <p className={`${getScoreColor(region.happinessScore)} mt-0.5`}>
                    {region.happinessScore}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {region.change >= 0 ? (
                    <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5 text-red-600" />
                  )}
                  <span className={`text-sm ${region.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {Math.abs(region.change).toFixed(2)}%
                  </span>
                </div>
              </div>
              
              <Progress value={region.happinessScore} className="h-1.5 mb-3" />
              
              <div className="space-y-1">
                <p className="text-sm text-gray-600">
                  {region.totalFeedback.toLocaleString()} responses
                </p>
                {region.topIssue && (
                  <p className="text-xs text-gray-500">
                    Top: {region.topIssue}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}