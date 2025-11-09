import { Badge } from './ui/badge';
import { Activity, Radio, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

interface LiveStreamIndicatorProps {
  eventsPerMinute: number;
  isStreaming: boolean;
  totalEventsToday: number;
}

export function LiveStreamIndicator({ eventsPerMinute, isStreaming, totalEventsToday }: LiveStreamIndicatorProps) {
  return (
    <div className="flex items-center gap-4 px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 rounded-lg">
      {/* Live Indicator */}
      <div className="flex items-center gap-2">
        {isStreaming ? (
          <>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="relative"
            >
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <div className="absolute inset-0 w-3 h-3 bg-red-500 rounded-full animate-ping opacity-75" />
            </motion.div>
            <span className="text-red-600">LIVE</span>
          </>
        ) : (
          <>
            <div className="w-3 h-3 bg-gray-400 rounded-full" />
            <span className="text-gray-600">OFFLINE</span>
          </>
        )}
      </div>

      {/* Stream Stats */}
      <div className="h-6 w-px bg-pink-300" />
      
      <div className="flex items-center gap-2">
        <Activity className="w-4 h-4 text-pink-600" />
        <span className="text-gray-900">{eventsPerMinute}</span>
        <span className="text-gray-600 text-sm">events/min</span>
      </div>

      <div className="h-6 w-px bg-pink-300" />

      <div className="flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-purple-600" />
        <span className="text-gray-900">{totalEventsToday.toLocaleString()}</span>
        <span className="text-gray-600 text-sm">today</span>
      </div>

      {/* Pulse Animation */}
      {isStreaming && (
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="ml-auto"
        >
          <Badge className="bg-pink-600 text-white flex items-center gap-1">
            <Radio className="w-3 h-3" />
            Streaming Live Data
          </Badge>
        </motion.div>
      )}
    </div>
  );
}
