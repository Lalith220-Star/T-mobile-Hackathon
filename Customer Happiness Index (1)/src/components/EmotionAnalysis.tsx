import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Heart, Angry, Laugh, Frown, Sparkles, MessageCircle } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

interface EmotionData {
  emotion: string;
  current: number;
  previous: number;
}

interface EmotionAnalysisProps {
  emotions: EmotionData[];
  dominantEmotion: string;
  emotionalVolatility: number;
}

export function EmotionAnalysis({ emotions, dominantEmotion, emotionalVolatility }: EmotionAnalysisProps) {
  const getEmotionIcon = (emotion: string) => {
    const icons: Record<string, JSX.Element> = {
      'Joy': <Laugh className="w-6 h-6 text-yellow-500" />,
      'Trust': <Heart className="w-6 h-6 text-pink-500" />,
      'Frustration': <Angry className="w-6 h-6 text-red-500" />,
      'Disappointment': <Frown className="w-6 h-6 text-gray-500" />,
      'Excitement': <Sparkles className="w-6 h-6 text-purple-500" />,
      'Concern': <MessageCircle className="w-6 h-6 text-orange-500" />
    };
    return icons[emotion] || <MessageCircle className="w-6 h-6" />;
  };

  const getVolatilityColor = (volatility: number) => {
    if (volatility < 30) return 'text-green-600';
    if (volatility < 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-pink-600" />
          Deep Emotion Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg">
            <p className="text-gray-600 mb-2">Dominant Emotion</p>
            <div className="flex items-center gap-2">
              {getEmotionIcon(dominantEmotion)}
              <p className="text-pink-600">{dominantEmotion}</p>
            </div>
          </div>
          <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
            <p className="text-gray-600 mb-2">Emotional Volatility</p>
            <p className={getVolatilityColor(emotionalVolatility)}>
              {emotionalVolatility}%
            </p>
            <p className="text-gray-500">
              {emotionalVolatility < 30 ? 'Stable' : emotionalVolatility < 60 ? 'Moderate' : 'High'}
            </p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={emotions}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="emotion" stroke="#6b7280" />
            <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" />
            <Radar 
              name="Current Week" 
              dataKey="current" 
              stroke="#ec4899" 
              fill="#ec4899" 
              fillOpacity={0.6} 
            />
            <Radar 
              name="Previous Week" 
              dataKey="previous" 
              stroke="#9333ea" 
              fill="#9333ea" 
              fillOpacity={0.3} 
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
          </RadarChart>
        </ResponsiveContainer>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
          {emotions.map((emotion) => (
            <div key={emotion.emotion} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
              {getEmotionIcon(emotion.emotion)}
              <div>
                <p className="text-gray-600">{emotion.emotion}</p>
                <p className="text-gray-900">{emotion.current}%</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
