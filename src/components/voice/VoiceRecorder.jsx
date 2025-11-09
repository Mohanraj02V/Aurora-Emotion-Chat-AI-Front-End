import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Trash2 } from 'lucide-react';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { LoadingSpinner } from '../common/LoadingSpinner';

export const VoiceRecorder = ({ onRecordingComplete, isProcessing }) => {
  const {
    isRecording,
    audioBlob,
    error,
    startRecording,
    stopRecording,
    resetRecording
  } = useAudioRecorder();

  const audioRef = useRef(null);
  const [audioUrl, setAudioUrl] = useState('');
  const hasSentRef = useRef(false);

  useEffect(() => {
    if (audioBlob && !hasSentRef.current && !isProcessing) {
      const url = URL.createObjectURL(audioBlob);
      setAudioUrl(url);
      hasSentRef.current = true;
      onRecordingComplete(audioBlob);
    }
  }, [audioBlob, isProcessing, onRecordingComplete]);

  const handleStartRecording = async () => {
    hasSentRef.current = false;
    await startRecording();
  };

  const handleStopRecording = () => {
    stopRecording();
  };

  const handlePlayRecording = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const handleResetRecording = () => {
    resetRecording();
    setAudioUrl('');
    hasSentRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="flex items-center justify-center space-x-4">
        {!audioBlob ? (
          <>
            <button
              onClick={isRecording ? handleStopRecording : handleStartRecording}
              disabled={isProcessing}
              className={`
                w-16 h-16 rounded-full flex items-center justify-center
                transition-all duration-200 transform
                ${isRecording
                  ? 'bg-red-500 hover:bg-red-600 scale-110'
                  : 'bg-indigo-600 hover:bg-indigo-700'
                }
                ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
              `}
            >
              {isRecording ? (
                <Square className="w-6 h-6 text-white" />
              ) : (
                <Mic className="w-6 h-6 text-white" />
              )}
            </button>

            {isRecording && (
              <div className="flex items-center space-x-2 text-red-400">
                <div className="w-2 h-2 bg-red-400 rounded-full voice-pulse"></div>
                <span className="text-sm">Recording...</span>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center space-x-4">
            <button
              onClick={handlePlayRecording}
              className="w-12 h-12 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-105"
            >
              <Play className="w-5 h-5 text-white ml-1" />
            </button>

            <button
              onClick={handleResetRecording}
              className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-105"
            >
              <Trash2 className="w-5 h-5 text-white" />
            </button>

            <span className="text-sm text-gray-400">Ready to process</span>
          </div>
        )}
      </div>

      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          className="hidden"
        />
      )}

      {isProcessing && (
        <div className="flex items-center justify-center space-x-2 text-cyan-400">
          <LoadingSpinner size="sm" />
          <span>Processing your message...</span>
        </div>
      )}
    </div>
  );
};