import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Sparkles, Star, Heart, TrendingUp, Share2, Award } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface DelightMoment {
  id: string;
  customerName: string;
  message: string;
  rating: number;
  timestamp: string;
  category: string;
  employeeInvolved?: string;
  viralPotential: number;
}

interface MomentsOfDelightProps {
  moments: DelightMoment[];
}

export function MomentsOfDelight({ moments }: MomentsOfDelightProps) {
  const getViralColor = (score: number) => {
    if (score >= 80) return 'text-pink-600';
    if (score >= 60) return 'text-purple-600';
    return 'text-blue-600';
  };

  const handleShare = (moment: DelightMoment) => {
    console.log('Sharing moment:', moment);
    // Could integrate with social media or internal communications
  };

  const handleRecognize = (employeeName: string) => {
    console.log('Recognizing employee:', employeeName);
    // Could send recognition to HR system or team chat
  };

  return (
    <Card className="shadow-sm border-pink-200 bg-gradient-to-br from-pink-50 to-purple-50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-pink-600" />
            ✨ Moments of Delight
          </CardTitle>
          <Badge className="bg-pink-600 text-white">
            {moments.length} Today
          </Badge>
        </div>
        <p className="text-gray-600 text-sm mt-1">
          Exceptional customer experiences worth celebrating and sharing
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {moments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Heart className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No moments of delight captured yet today.</p>
              <p className="text-sm mt-1">Create amazing experiences and they'll appear here!</p>
            </div>
          ) : (
            moments.map((moment, index) => (
              <motion.div
                key={moment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-white rounded-lg border border-pink-200 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white fill-white" />
                    </div>
                    <div>
                      <p className="text-gray-900">{moment.customerName}</p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < moment.rating
                                ? 'text-yellow-500 fill-yellow-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {moment.category}
                    </Badge>
                    {moment.viralPotential >= 60 && (
                      <Badge className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Viral Potential
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="mb-3 pl-12">
                  <p className="text-gray-700 italic">"{moment.message}"</p>
                  <p className="text-gray-500 text-xs mt-2">{moment.timestamp}</p>
                </div>

                {/* Employee Recognition */}
                {moment.employeeInvolved && (
                  <div className="mb-3 pl-12 p-2 bg-green-50 rounded border border-green-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm">
                        <Award className="w-4 h-4 text-green-600" />
                        <span className="text-gray-700">
                          Handled by: <strong className="text-green-700">{moment.employeeInvolved}</strong>
                        </span>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-green-600 hover:text-green-700 h-auto py-1"
                        onClick={() => handleRecognize(moment.employeeInvolved!)}
                      >
                        <Award className="w-3 h-3 mr-1" />
                        Recognize
                      </Button>
                    </div>
                  </div>
                )}

                {/* Viral Potential Meter */}
                <div className="pl-12 mb-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-600">Share Potential</span>
                    <span className={getViralColor(moment.viralPotential)}>
                      {moment.viralPotential.toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-500 to-purple-600 transition-all duration-500"
                      style={{ width: `${moment.viralPotential}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pl-12">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-xs"
                    onClick={() => handleShare(moment)}
                  >
                    <Share2 className="w-3 h-3 mr-1" />
                    Share Story
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 text-xs bg-gradient-to-r from-pink-600 to-purple-600 text-white"
                  >
                    <Heart className="w-3 h-3 mr-1" />
                    Feature This
                  </Button>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Summary Stats */}
        {moments.length > 0 && (
          <div className="mt-4 pt-4 border-t border-pink-200">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-white rounded-lg border border-pink-200">
                <p className="text-pink-600">{moments.filter(m => m.rating === 5).length}</p>
                <p className="text-gray-600 text-xs mt-1">5-Star Reviews</p>
              </div>
              <div className="p-3 bg-white rounded-lg border border-purple-200">
                <p className="text-purple-600">
                  {moments.filter(m => m.viralPotential >= 80).length}
                </p>
                <p className="text-gray-600 text-xs mt-1">High Viral Potential</p>
              </div>
              <div className="p-3 bg-white rounded-lg border border-blue-200">
                <p className="text-blue-600">
                  {moments.filter(m => m.employeeInvolved).length}
                </p>
                <p className="text-gray-600 text-xs mt-1">Employee Mentions</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
