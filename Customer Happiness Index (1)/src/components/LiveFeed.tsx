import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Smile, Meh, Frown, Radio, Headphones } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface FeedItem {
  id: string;
  type: 'positive' | 'neutral' | 'negative';
  message: string;
  location: string;
  timestamp: string;
  audioUrl?: string;
}

interface LiveFeedProps {
  feedItems: FeedItem[];
}

export function LiveFeed({ feedItems }: LiveFeedProps) {
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const getSentimentIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return <Smile className="w-4 h-4 text-green-600" />;
      case 'neutral':
        return <Meh className="w-4 h-4 text-gray-600" />;
      case 'negative':
        return <Frown className="w-4 h-4 text-red-600" />;
    }
  };

  const getSentimentColor = (type: string) => {
    switch (type) {
      case 'positive':
        return 'border-l-green-500';
      case 'neutral':
        return 'border-l-gray-500';
      case 'negative':
        return 'border-l-red-500';
    }
  };

  const toggleAudio = (audioUrl: string, feedId: string) => {
    const audioElement = document.getElementById(`audio-${feedId}`) as HTMLAudioElement;
    if (audioElement) {
      if (playingAudio === feedId) {
        audioElement.pause();
        setPlayingAudio(null);
      } else {
        // Pause any currently playing audio
        if (playingAudio) {
          const currentAudio = document.getElementById(`audio-${playingAudio}`) as HTMLAudioElement;
          if (currentAudio) currentAudio.pause();
        }
        audioElement.play();
        setPlayingAudio(feedId);
      }
    }
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <Radio className="w-5 h-5 text-pink-600" />
          Live Feedback
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-auto" />
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3 max-h-[440px] overflow-y-auto pr-2">
          <AnimatePresence initial={false}>
            {feedItems.slice(0, 8).map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className={`p-3 bg-white rounded-lg border-l-4 border ${getSentimentColor(item.type)} hover:shadow-sm transition-shadow`}
              >
                <div className="flex items-start gap-2">
                  {getSentimentIcon(item.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 text-sm leading-relaxed">{item.message}</p>
                    
                    {item.audioUrl && (
                      <div className="mt-2">
                        <button
                          onClick={() => toggleAudio(item.audioUrl!, item.id)}
                          className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-full text-xs transition-colors"
                        >
                          <Headphones className="w-3.5 h-3.5" />
                          {playingAudio === item.id ? 'Pause Voice Message' : 'Play Voice Message'}
                        </button>
                        <audio 
                          id={`audio-${item.id}`}
                          src={item.audioUrl}
                          onEnded={() => setPlayingAudio(null)}
                          className="hidden"
                        />
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                      <span>{item.location}</span>
                      <span>•</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}