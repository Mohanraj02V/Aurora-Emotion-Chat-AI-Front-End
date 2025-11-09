import { useState, useRef, useCallback } from 'react';

export const useAudioRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [error, setError] = useState(null);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);
  const stream = useRef(null);
  const isProcessingRef = useRef(false);

  const startRecording = useCallback(async () => {
    try {
      if (isProcessingRef.current) return;
      
      setError(null);
      audioChunks.current = [];
      isProcessingRef.current = true;
      
      const audioStream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          sampleRate: 16000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true
        } 
      });
      
      stream.current = audioStream;
      
      mediaRecorder.current = new MediaRecorder(audioStream, {
        mimeType: 'audio/webm;codecs=opus'
      });
      
      mediaRecorder.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.current.push(event.data);
        }
      };
      
      mediaRecorder.current.onstop = () => {
        if (audioChunks.current.length > 0 && !audioBlob) {
          const blob = new Blob(audioChunks.current, { type: 'audio/webm' });
          setAudioBlob(blob);
        }
        isProcessingRef.current = false;
        
        if (stream.current) {
          stream.current.getTracks().forEach(track => track.stop());
          stream.current = null;
        }
      };
      
      mediaRecorder.current.start(100);
      setIsRecording(true);
      
    } catch (err) {
      setError(`Failed to start recording: ${err.message}`);
      console.error('Recording error:', err);
      isProcessingRef.current = false;
    }
  }, [audioBlob]);

  const stopRecording = useCallback(() => {
    if (mediaRecorder.current && isRecording && isProcessingRef.current) {
      mediaRecorder.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);

  const resetRecording = useCallback(() => {
    setAudioBlob(null);
    setError(null);
    audioChunks.current = [];
    isProcessingRef.current = false;
  }, []);

  return {
    isRecording,
    audioBlob,
    error,
    startRecording,
    stopRecording,
    resetRecording
  };
};