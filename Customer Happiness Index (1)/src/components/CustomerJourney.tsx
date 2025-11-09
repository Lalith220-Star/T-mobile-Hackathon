import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MapPin, ShoppingCart, Headphones, Signal, CreditCard, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

interface JourneyStage {
  stage: string;
  icon: string;
  happinessScore: number;
  volume: number;
  topComplaint?: string;
  topPraise?: string;
}

interface CustomerJourneyProps {
  stages: JourneyStage[];
}

export function CustomerJourney({ stages }: CustomerJourneyProps) {
  const getIcon = (iconName: string) => {
    const icons: Record<string, JSX.Element> = {
      'shopping': <ShoppingCart className="w-6 h-6" />,
      'activation': <Smartphone className="w-6 h-6" />,
      'usage': <Signal className="w-6 h-6" />,
      'billing': <CreditCard className="w-6 h-6" />,
      'support': <Headphones className="w-6 h-6" />,
      'location': <MapPin className="w-6 h-6" />
    };
    return icons[iconName] || <MapPin className="w-6 h-6" />;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getScoreTextColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-pink-600" />
          Customer Journey Sentiment Map
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Journey path line */}
          <div className="absolute top-8 left-8 right-8 h-1 bg-gray-200 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {stages.map((stage, index) => (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Circle node */}
                <div className="flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${getScoreColor(stage.happinessScore)} text-white shadow-lg z-10 mb-2`}>
                    {getIcon(stage.icon)}
                  </div>
                  
                  <div className="text-center">
                    <p className="text-gray-900 mb-1">{stage.stage}</p>
                    <p className={`${getScoreTextColor(stage.happinessScore)} mb-1`}>
                      {stage.happinessScore}
                    </p>
                    <p className="text-gray-500">
                      {stage.volume.toLocaleString()} interactions
                    </p>
                  </div>

                  {/* Hover details */}
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200 w-full">
                    {stage.topPraise && (
                      <div className="mb-2">
                        <p className="text-green-700">
                          ✓ {stage.topPraise}
                        </p>
                      </div>
                    )}
                    {stage.topComplaint && (
                      <div>
                        <p className="text-red-700">
                          ✗ {stage.topComplaint}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
