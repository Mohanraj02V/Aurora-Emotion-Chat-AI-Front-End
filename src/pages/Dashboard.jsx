import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { VoiceRecorder } from '../components/voice/VoiceRecorder';
import { TextChat } from '../components/voice/TextChat';
import { ConversationItem } from '../components/voice/ConversationItem';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { voiceService } from '../services/api';
import { Mic, MessageSquare } from 'lucide-react';

export const Dashboard = () => {
  const [conversations, setConversations] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState('voice');
  const messagesEndRef = useRef(null);
  const isProcessingRef = useRef(false);

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [conversations]);

  const loadConversations = async () => {
    try {
      const data = await voiceService.getConversations();
      setConversations(data);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    }
  };

  const handleRecordingComplete = async (audioBlob) => {
    if (isProcessingRef.current) return;
    
    isProcessingRef.current = true;
    setIsProcessing(true);
    
    try {
      const audioFile = new File([audioBlob], `recording-${Date.now()}.webm`, { 
        type: 'audio/webm' 
      });
      
      const response = await voiceService.processAudio(audioFile);
      
      if (response && response.conversation) {
        handleNewConversation(response.conversation);
      } else {
        handleNewConversation({
          id: Date.now(),
          user_message: "Voice message",
          assistant_response: "Sorry, I couldn't process your voice message. Please try again.",
          emotion_data: { dominant_emotion: 'neutral' },
          created_at: new Date().toISOString()
        });
      }
      
    } catch (error) {
      console.error('Failed to process audio:', error);
      handleNewConversation({
        id: Date.now(),
        user_message: "Voice message",
        assistant_response: "Sorry, I encountered an error. Please try again or use text chat.",
        emotion_data: { dominant_emotion: 'neutral' },
        created_at: new Date().toISOString()
      });
    } finally {
      setIsProcessing(false);
      isProcessingRef.current = false;
    }
  };

  const handleTextMessage = async (text) => {
    if (!text.trim() || isProcessingRef.current) return;
    
    isProcessingRef.current = true;
    setIsProcessing(true);
    
    try {
      const response = await voiceService.processText(text);
      
      if (response && response.conversation) {
        handleNewConversation(response.conversation);
      } else {
        handleNewConversation({
          id: Date.now(),
          user_message: text,
          assistant_response: "Sorry, I couldn't process your message. Please try again.",
          emotion_data: { dominant_emotion: 'neutral' },
          created_at: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Failed to process text:', error);
      handleNewConversation({
        id: Date.now(),
        user_message: text,
        assistant_response: "Sorry, I encountered an error. Please try again.",
        emotion_data: { dominant_emotion: 'neutral' },
        created_at: new Date().toISOString()
      });
    } finally {
      setIsProcessing(false);
      isProcessingRef.current = false;
    }
  };

  const handleNewConversation = (conversation) => {
    setConversations(prev => [conversation, ...prev]);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const clearConversations = () => {
    setConversations([]);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <h1 className="text-3xl font-bold text-white">Aurora AI Assistant</h1>
            <div className="flex items-center space-x-2 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm">Ready</span>
            </div>
          </div>
          
          <button
            onClick={clearConversations}
            className="btn-secondary text-sm"
          >
            Clear Chat
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <div className="card">
              <div className="flex border-b border-gray-700">
                <button
                  onClick={() => setActiveTab('voice')}
                  className={`flex items-center space-x-2 px-4 py-3 font-medium transition-colors ${
                    activeTab === 'voice'
                      ? 'text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                  <span>Voice Chat</span>
                </button>
                <button
                  onClick={() => setActiveTab('text')}
                  className={`flex items-center space-x-2 px-4 py-3 font-medium transition-colors ${
                    activeTab === 'text'
                      ? 'text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Text Chat</span>
                </button>
              </div>

              <div className="mt-6">
                {activeTab === 'voice' ? (
                  <VoiceRecorder
                    onRecordingComplete={handleRecordingComplete}
                    isProcessing={isProcessing}
                  />
                ) : (
                  <TextChat
                    onSendMessage={handleTextMessage}
                    isProcessing={isProcessing}
                  />
                )}
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white">
                  Conversation History
                </h2>
                <span className="text-sm text-gray-400">
                  {conversations.length} messages
                </span>
              </div>
              
              <div className="space-y-6 max-h-96 overflow-y-auto pr-4">
                {conversations.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <p>No conversations yet. Start by {activeTab === 'voice' ? 'recording a message' : 'typing a message'}!</p>
                  </div>
                ) : (
                  conversations.map((conversation) => (
                    <ConversationItem
                      key={conversation.id}
                      conversation={conversation}
                    />
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">
                Chat Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Total Messages:</span>
                  <span className="text-white font-semibold">
                    {conversations.length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Active Mode:</span>
                  <span className="text-cyan-400 font-semibold capitalize">
                    {activeTab}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Status:</span>
                  <span className={`font-semibold ${
                    isProcessing ? 'text-yellow-400' : 'text-green-400'
                  }`}>
                    {isProcessing ? 'Processing...' : 'Ready'}
                  </span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => setActiveTab(activeTab === 'voice' ? 'text' : 'voice')}
                  className="w-full btn-secondary text-left p-3"
                >
                  Switch to {activeTab === 'voice' ? 'Text' : 'Voice'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};