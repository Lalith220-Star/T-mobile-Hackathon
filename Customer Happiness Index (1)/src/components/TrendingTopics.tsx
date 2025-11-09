import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Hash, TrendingUp, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

interface Topic {
  id: string;
  keyword: string;
  mentions: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  change: number;
  relatedIssues?: string[];
}

interface TrendingTopicsProps {
  topics: Topic[];
}

export function TrendingTopics({ topics }: TrendingTopicsProps) {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-700 border-green-300';
      case 'neutral': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'negative': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const maxMentions = Math.max(...topics.map(t => t.mentions));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Hash className="w-5 h-5 text-pink-600" />
          Trending Topics & Keywords
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`px-3 py-1 rounded-full text-sm border ${getSentimentColor(topic.sentiment)}`}>
                    {topic.keyword}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MessageSquare className="w-4 h-4" />
                    <span>{topic.mentions.toLocaleString()} mentions</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className={`w-4 h-4 ${topic.change >= 0 ? 'text-green-600' : 'text-red-600'}`} />
                  <span className={topic.change >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {topic.change >= 0 ? '+' : ''}{topic.change}%
                  </span>
                </div>
              </div>
              
              {/* Visual bar showing relative volume */}
              <div className="w-full bg-gray-100 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(topic.mentions / maxMentions) * 100}%` }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`h-2 rounded-full ${
                    topic.sentiment === 'positive' ? 'bg-green-500' :
                    topic.sentiment === 'negative' ? 'bg-red-500' : 'bg-gray-400'
                  }`}
                />
              </div>

              {topic.relatedIssues && topic.relatedIssues.length > 0 && (
                <div className="flex items-center gap-2 ml-2">
                  <span className="text-gray-500">Related:</span>
                  <div className="flex flex-wrap gap-1">
                    {topic.relatedIssues.map((issue, idx) => (
                      <span key={idx} className="text-gray-600 bg-gray-100 px-2 py-0.5 rounded text-sm">
                        {issue}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
