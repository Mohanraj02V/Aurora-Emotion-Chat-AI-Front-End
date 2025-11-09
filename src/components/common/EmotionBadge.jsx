// import React from 'react';

// const emotionColors = {
//   joy: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
//   sadness: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
//   anger: 'bg-red-500/20 text-red-300 border-red-500/50',
//   fear: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
//   disgust: 'bg-green-500/20 text-green-300 border-green-500/50',
//   surprise: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
//   neutral: 'bg-gray-500/20 text-gray-300 border-gray-500/50'
// };

// const emotionIcons = {
//   joy: '😊',
//   sadness: '😢',
//   anger: '😠',
//   fear: '😨',
//   disgust: '😖',
//   surprise: '😲',
//   neutral: '😐'
// };

// export const EmotionBadge = ({ emotion, confidence, size = 'md' }) => {
//   const sizeClasses = {
//     sm: 'text-xs px-2 py-1',
//     md: 'text-sm px-3 py-1',
//     lg: 'text-base px-4 py-2'
//   };

//   if (!emotion || emotion === 'neutral') return null;

//   return (
//     <div
//       className={`
//         inline-flex items-center space-x-2 
//         border rounded-full
//         ${emotionColors[emotion] || emotionColors.neutral}
//         ${sizeClasses[size]}
//       `}
//     >
//       <span>{emotionIcons[emotion] || emotionIcons.neutral}</span>
//       <span className="capitalize">{emotion}</span>
//       {confidence && (
//         <span className="text-xs opacity-75">
//           {Math.round(confidence * 100)}%
//         </span>
//       )}
//     </div>
//   );
// };

import React from 'react';

const emotionColors = {
  joy: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
  sadness: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
  anger: 'bg-red-500/20 text-red-300 border-red-500/50',
  fear: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
  disgust: 'bg-green-500/20 text-green-300 border-green-500/50',
  surprise: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
  neutral: 'bg-gray-500/20 text-gray-300 border-gray-500/50'
};

const emotionIcons = {
  joy: '😊',
  sadness: '😢',
  anger: '😠',
  fear: '😨',
  disgust: '😖',
  surprise: '😲',
  neutral: '😐'
};

const emotionDescriptions = {
  joy: 'Happy & Positive',
  sadness: 'Sad & Melancholy',
  anger: 'Angry & Frustrated',
  fear: 'Anxious & Worried',
  disgust: 'Displeased & Disgusted',
  surprise: 'Surprised & Amazed',
  neutral: 'Neutral & Calm'
};

export const EmotionBadge = ({ emotion, confidence, size = 'md', showDescription = false }) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2'
  };

  if (!emotion || emotion === 'neutral') return null;

  return (
    <div className="group relative">
      <div
        className={`
          inline-flex items-center space-x-2 
          border rounded-full cursor-help
          ${emotionColors[emotion] || emotionColors.neutral}
          ${sizeClasses[size]}
        `}
        title={`${emotionDescriptions[emotion]} (${Math.round((confidence || 0) * 100)}% confidence)`}
      >
        <span>{emotionIcons[emotion] || emotionIcons.neutral}</span>
        <span className="capitalize">{emotion}</span>
        {confidence && (
          <span className="text-xs opacity-75">
            {Math.round(confidence * 100)}%
          </span>
        )}
      </div>
      
      {/* Tooltip */}
      {showDescription && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10 border border-gray-600">
          {emotionDescriptions[emotion]}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
        </div>
      )}
    </div>
  );
};