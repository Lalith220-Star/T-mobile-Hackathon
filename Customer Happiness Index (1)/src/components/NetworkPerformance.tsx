import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Wifi, Signal, Activity } from 'lucide-react';

interface NetworkMetric {
  category: string;
  performance: number;
  target: number;
}

interface NetworkPerformanceProps {
  data: {
    metrics: NetworkMetric[];
    avgSpeed: number;
    uptime: number;
    callQuality: number;
  };
}

export function NetworkPerformance({ data }: NetworkPerformanceProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle>Network Performance</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
            <Wifi className="w-6 h-6 text-blue-600" />
            <div>
              <p className="text-blue-900">{data.avgSpeed} Mbps</p>
              <p className="text-blue-700 text-sm">Avg Speed</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
            <Signal className="w-6 h-6 text-green-600" />
            <div>
              <p className="text-green-900">{data.uptime}%</p>
              <p className="text-green-700 text-sm">Uptime</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
            <Activity className="w-6 h-6 text-purple-600" />
            <div>
              <p className="text-purple-900">{data.callQuality}%</p>
              <p className="text-purple-700 text-sm">Call Quality</p>
            </div>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data.metrics}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis 
              dataKey="category" 
              stroke="#9ca3af"
              tick={{ fontSize: 12 }}
              tickLine={false}
            />
            <YAxis 
              stroke="#9ca3af"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Bar dataKey="performance" fill="#ec4899" name="Current" radius={[4, 4, 0, 0]} />
            <Bar dataKey="target" fill="#e5e7eb" name="Target" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}