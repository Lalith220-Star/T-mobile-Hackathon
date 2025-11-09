import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Trophy, TrendingUp, Award, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line } from 'recharts';
import { useState } from 'react';

interface BenchmarkData {
  category: string;
  'T-Mobile': number;
  'Industry Avg': number;
  'Top Performer': number;
}

interface CompetitiveBenchmarkProps {
  data: BenchmarkData[];
  ranking: number;
  totalCompetitors: number;
}

export function CompetitiveBenchmark({ data, ranking, totalCompetitors }: CompetitiveBenchmarkProps) {
  const [chartType, setChartType] = useState<'bar' | 'radar'>('bar');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-pink-600" />
          Competitive Benchmark Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-6 h-6 text-yellow-600" />
              <p className="text-gray-600">Industry Ranking</p>
            </div>
            <p className="text-yellow-700">
              #{ranking} of {totalCompetitors}
            </p>
          </div>
          <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <p className="text-gray-600">Above Average</p>
            </div>
            <p className="text-green-700">
              +12.3 pts
            </p>
          </div>
        </div>

        <div className="flex justify-between mb-4">
          <button
            className={`px-4 py-2 rounded-lg ${chartType === 'bar' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => setChartType('bar')}
          >
            Bar Chart
          </button>
          <button
            className={`px-4 py-2 rounded-lg ${chartType === 'radar' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => setChartType('radar')}
          >
            Radar Chart
          </button>
        </div>

        {chartType === 'bar' && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" stroke="#6b7280" />
              <YAxis domain={[0, 100]} stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="T-Mobile" fill="#E20074" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Industry Avg" fill="#9ca3af" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Top Performer" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {chartType === 'radar' && (
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              <Radar name="T-Mobile" dataKey="T-Mobile" stroke="#ec4899" fill="#ec4899" fillOpacity={0.6} />
              <Radar name="Industry Avg" dataKey="Industry Avg" stroke="#9ca3af" fill="#9ca3af" fillOpacity={0.6} />
              <Radar name="Top Performer" dataKey="Top Performer" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        )}

        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-blue-900 mb-2">Key Insights</p>
          <ul className="space-y-1 text-blue-700">
            <li>• Leading in customer service response time</li>
            <li>• Opportunity to improve network reliability perception</li>
            <li>• Pricing satisfaction above industry average</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}