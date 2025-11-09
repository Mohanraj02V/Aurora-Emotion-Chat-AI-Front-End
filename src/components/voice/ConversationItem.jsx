// import React from 'react';
// import { User, Bot, Calendar, Volume2 } from 'lucide-react';
// import { EmotionBadge } from '../common/EmotionBadge';

// export const ConversationItem = ({ conversation, onPlayAudio }) => {
//   const { user_message, assistant_response, emotion_data, created_at } = conversation;
  
//   const formattedTime = new Date(created_at).toLocaleTimeString([], {
//     hour: '2-digit',
//     minute: '2-digit'
//   });

//   const handleSpeak = (text) => {
//     if ('speechSynthesis' in window) {
//       const utterance = new SpeechSynthesisUtterance(text);
//       utterance.rate = 0.8;
//       utterance.pitch = 1;
//       window.speechSynthesis.speak(utterance);
//     }
//   };

//   return (
//     <div className="space-y-4">
//       {/* User Message */}
//       <div className="flex space-x-4">
//         <div className="flex-shrink-0">
//           <div className="w-8 h-8 bg-aurora-primary rounded-full flex items-center justify-center">
//             <User className="w-4 h-4 text-white" />
//           </div>
//         </div>
//         <div className="flex-1 min-w-0">
//           <div className="bg-slate-700/50 rounded-lg p-4">
//             <p className="text-white">{user_message}</p>
//           </div>
//           <div className="mt-2 flex items-center space-x-2 text-xs text-gray-400">
//             <Calendar className="w-3 h-3" />
//             <span>{formattedTime}</span>
//           </div>
//         </div>
//       </div>

//       {/* Assistant Response */}
//       <div className="flex space-x-4">
//         <div className="flex-shrink-0">
//           <div className="w-8 h-8 bg-aurora-accent rounded-full flex items-center justify-center">
//             <Bot className="w-4 h-4 text-white" />
//           </div>
//         </div>
//         <div className="flex-1 min-w-0">
//           <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
//             <p className="text-gray-200">{assistant_response}</p>
            
//             {/* Emotion and Actions */}
//             <div className="mt-3 flex items-center justify-between">
//               <div className="flex items-center space-x-2">
//                 {emotion_data?.dominant_emotion && (
//                   <EmotionBadge
//                     emotion={emotion_data.dominant_emotion}
//                     confidence={emotion_data.confidence}
//                     size="sm"
//                   />
//                 )}
//               </div>
              
//               <button
//                 onClick={() => handleSpeak(assistant_response)}
//                 className="flex items-center space-x-1 text-xs text-aurora-accent hover:text-aurora-primary transition-colors"
//               >
//                 <Volume2 className="w-3 h-3" />
//                 <span>Speak</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

import React from 'react';
import { User, Bot, Calendar, Volume2, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';
import { EmotionBadge } from '../common/EmotionBadge';

export const ConversationItem = ({ conversation, onPlayAudio }) => {
  const { user_message, assistant_response, emotion_data, created_at } = conversation;
  
  const formattedTime = new Date(created_at).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });

  const formattedDate = new Date(created_at).toLocaleDateString();

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  const handleFeedback = (isPositive) => {
    // Implement feedback system
    console.log(`Feedback: ${isPositive ? 'positive' : 'negative'} for message`, conversation.id);
  };

  return (
    <div className="space-y-4">
      {/* User Message */}
      <div className="flex space-x-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="bg-gray-700/50 rounded-lg p-4">
            <p className="text-white whitespace-pre-wrap">{user_message}</p>
          </div>
          <div className="mt-2 flex items-center space-x-4 text-xs text-gray-400">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{formattedTime}</span>
            </div>
            <button
              onClick={() => handleCopy(user_message)}
              className="flex items-center space-x-1 hover:text-gray-300 transition-colors"
              title="Copy message"
            >
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </button>
          </div>
        </div>
      </div>

      {/* Assistant Response */}
      <div className="flex space-x-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-200 whitespace-pre-wrap">{assistant_response}</p>
            
            {/* Emotion and Actions */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {emotion_data?.dominant_emotion && emotion_data.dominant_emotion !== 'neutral' && (
                  <EmotionBadge
                    emotion={emotion_data.dominant_emotion}
                    confidence={emotion_data.confidence}
                    size="sm"
                  />
                )}
                <span className="text-xs text-gray-500">
                  {formattedDate}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleSpeak(assistant_response)}
                  className="flex items-center space-x-1 text-xs text-cyan-400 hover:text-cyan-300 transition-colors p-1"
                  title="Speak response"
                >
                  <Volume2 className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleCopy(assistant_response)}
                  className="flex items-center space-x-1 text-xs text-gray-400 hover:text-gray-300 transition-colors p-1"
                  title="Copy response"
                >
                  <Copy className="w-3 h-3" />
                </button>
                <div className="flex items-center space-x-1 border-l border-gray-600 pl-2">
                  <button
                    onClick={() => handleFeedback(true)}
                    className="text-xs text-gray-400 hover:text-green-400 transition-colors p-1"
                    title="Good response"
                  >
                    <ThumbsUp className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleFeedback(false)}
                    className="text-xs text-gray-400 hover:text-red-400 transition-colors p-1"
                    title="Bad response"
                  >
                    <ThumbsDown className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Separator */}
      <div className="border-t border-gray-700 my-4"></div>
    </div>
  );
};