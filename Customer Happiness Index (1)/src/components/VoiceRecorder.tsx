import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Mic, Square, Play, Trash2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VoiceRecorderProps {
  onRecordingComplete: (audioBlob: Blob) => void;
  onRecordingDelete: () => void;
  disabled?: boolean;
}

export function VoiceRecorder({ onRecordingComplete, onRecordingDelete, disabled }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (audioURL) {
        URL.revokeObjectURL(audioURL);
      }
    };
  }, [audioURL]);

  const startRecording = async () => {
    setPermissionError(null);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);
        onRecordingComplete(audioBlob);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error starting recording:', error);
      
      if (error instanceof Error) {
        if (error.name === 'NotAllowedError') {
          setPermissionError('Microphone access denied. Please allow microphone access in your browser settings.');
        } else if (error.name === 'NotFoundError') {
          setPermissionError('No microphone found. Please connect a microphone and try again.');
        } else if (error.name === 'NotReadableError') {
          setPermissionError('Microphone is already in use by another application.');
        } else {
          setPermissionError('Unable to access microphone. Please check your browser permissions.');
        }
      } else {
        setPermissionError('Unable to access microphone. Please check your browser permissions.');
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const deleteRecording = () => {
    if (audioURL) {
      URL.revokeObjectURL(audioURL);
    }
    setAudioURL(null);
    setRecordingTime(0);
    audioChunksRef.current = [];
    onRecordingDelete();
  };

  const playAudio = () => {
    if (audioURL && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-3">
      {audioURL && (
        <audio 
          ref={audioRef} 
          src={audioURL} 
          onEnded={() => setIsPlaying(false)}
          className="hidden"
        />
      )}
      
      {permissionError && (
        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start gap-2">
            <Mic className="w-4 h-4 text-yellow-600 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-yellow-900 text-sm">{permissionError}</p>
              <Button 
                variant="link" 
                size="sm" 
                onClick={() => setPermissionError(null)}
                className="h-auto p-0 mt-1 text-yellow-700 hover:text-yellow-800"
              >
                Dismiss
              </Button>
            </div>
          </div>
        </div>
      )}
      
      <AnimatePresence mode="wait">
        {!audioURL ? (
          <motion.div
            key="recorder"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-3"
          >
            {!isRecording ? (
              <Button
                type="button"
                variant="outline"
                onClick={startRecording}
                disabled={disabled}
                className="flex-1 border-2 border-pink-300 hover:bg-pink-50 transition-colors"
              >
                <Mic className="w-4 h-4 mr-2" />
                Record Voice Message
              </Button>
            ) : (
              <>
                <div className="flex-1 flex items-center gap-3 p-3 bg-red-50 border-2 border-red-300 rounded-lg">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-3 h-3 bg-red-500 rounded-full"
                  />
                  <span className="text-red-900">Recording...</span>
                  <span className="text-red-700 ml-auto">{formatTime(recordingTime)}</span>
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={stopRecording}
                  size="icon"
                >
                  <Square className="w-4 h-4" />
                </Button>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="player"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-3 p-3 bg-green-50 border-2 border-green-300 rounded-lg"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={playAudio}
              className="shrink-0"
            >
              <Play className={`w-4 h-4 ${isPlaying ? 'text-green-600' : ''}`} />
            </Button>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-green-900 text-sm">Voice message recorded</span>
                <span className="text-green-700 text-sm">{formatTime(recordingTime)}</span>
              </div>
              <div className="h-1 bg-green-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-green-600"
                  initial={{ width: '0%' }}
                  animate={{ width: isPlaying ? '100%' : '0%' }}
                  transition={{ duration: recordingTime }}
                />
              </div>
            </div>
            
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={deleteRecording}
              className="shrink-0 text-red-600 hover:text-red-700 hover:bg-red-100"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
      
      <p className="text-xs text-gray-500">
        {audioURL 
          ? 'Voice message will be included with your feedback' 
          : 'Optional: Add a voice message to your feedback'
        }
      </p>
    </div>
  );
}