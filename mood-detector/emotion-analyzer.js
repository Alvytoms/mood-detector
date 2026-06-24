// EMOTION ANALYSIS WITH IMPROVED LOCAL + HUGGINGFACE
const HF_TOKEN = 'YOUR_HF_TOKEN_HERE'; // Replace with your actual HuggingFace token

const EMOTION_EMOJI_MAP = {
  'joy': '😂',
  'happy': '😊',
  'love': '😍',
  'excited': '😍',
  'neutral': '😐',
  'surprise': '😱',
  'fear': '😱',
  'sadness': '😢',
  'anger': '😤',
  'disgusted': '😤',
  'confident': '😎',
  'grateful': '🤗',
  'thoughtful': '🤔',
  'worried': '😕',
  'motivated': '💪',
  'celebration': '🎉',
  'romantic': '💕',
  'confused': '🤔'
};

// ENHANCED LOCAL SENTIMENT ANALYSIS
function localSentimentAnalysis(text) {
  const lowerText = text.toLowerCase();
  
  // Emotion word categories
  const joyWords = ["happy", "joy", "celebrate", "celebration", "cheers", "laugh", "funny", "fun", "awesome", "great", "wonderful", "amazing"];
  const loveWords = ["love", "romance", "romantic", "wedding", "marry", "marriage", "beautiful", "gorgeous", "handsome", "lovely", "affection", "passion", "desire", "infatuation"];
  const motivatedWords = ["fitness", "gym", "exercise", "workout", "strength", "training", "achieve", "goal", "success", "accomplished", "strong", "power", "energy"];
  const celebrationWords = ["celebrate", "celebration", "victory", "win", "champion", "victory", "triumph", "success", "achievement"];
  const sadWords = ["sad", "sadness", "cry", "crying", "tears", "depressed", "depression", "upset", "unhappy", "miserable", "heartbreak"];
  const angryWords = ["angry", "anger", "rage", "furious", "hate", "annoyed", "frustrated", "irritated", "mad"];
  const scaredWords = ["scared", "fear", "terror", "horror", "shock", "shocked", "nightmare", "frightened"];
  const confusedWords = ["confused", "confusing", "unclear", "unclear", "puzzle", "question", "wonder", "thinking"];
  const worriedWords = ["worry", "worried", "concern", "concerned", "anxious", "stress", "stressed", "nervous"];
  const gratefulWords = ["grateful", "gratitude", "thanks", "thank", "appreciate", "appreciation", "blessed", "thankful"];
  
  let scores = {
    joy: 0,
    love: 0,
    motivated: 0,
    celebration: 0,
    sad: 0,
    angry: 0,
    scared: 0,
    confused: 0,
    worried: 0,
    grateful: 0
  };
  
  // Count words in each category
  joyWords.forEach(word => {
    scores.joy += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length;
  });
  
  loveWords.forEach(word => {
    scores.love += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length * 2; // Extra weight
  });
  
  motivatedWords.forEach(word => {
    scores.motivated += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length;
  });
  
  celebrationWords.forEach(word => {
    scores.celebration += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length;
  });
  
  sadWords.forEach(word => {
    scores.sad += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length;
  });
  
  angryWords.forEach(word => {
    scores.angry += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length;
  });
  
  scaredWords.forEach(word => {
    scores.scared += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length;
  });
  
  confusedWords.forEach(word => {
    scores.confused += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length;
  });
  
  worriedWords.forEach(word => {
    scores.worried += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length;
  });
  
  gratefulWords.forEach(word => {
    scores.grateful += (lowerText.match(new RegExp('\\b' + word + '\\b', 'g')) || []).length;
  });
  
  // Find highest scoring emotion
  let topEmotion = 'neutral';
  let topScore = 0;
  
  for (const [emotion, score] of Object.entries(scores)) {
    if (score > topScore) {
      topScore = score;
      topEmotion = emotion;
    }
  }
  
  // Return emotion with confidence
  const confidence = Math.min(topScore / 10, 1); // Normalize to 0-1
  return { emotion: topEmotion, score: Math.max(confidence, 0.3) };
}

// ANALYZE WITH HUGGINGFACE (Try, but fallback if fails)
async function analyzeEmotionWithHF(text) {
  try {
    if (!text || text.length < 20) {
      const result = localSentimentAnalysis(text);
      return result;
    }

    // Use HuggingFace for emotion detection
    const response = await fetch(
      "https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base",
      {
        headers: { Authorization: `Bearer ${HF_TOKEN}` },
        method: "POST",
        body: JSON.stringify({ inputs: text.substring(0, 512) }),
      }
    );

    if (!response.ok) {
      console.warn('HF API not available, using local analysis');
      return localSentimentAnalysis(text);
    }

    const result = await response.json();
    
    if (Array.isArray(result) && result[0] && Array.isArray(result[0])) {
      // Get top emotion
      const topEmotion = result[0][0];
      const emotion = topEmotion.label.toLowerCase();
      const score = topEmotion.score;
      
      return { emotion: emotion, score: score };
    }
    
    // Fallback
    return localSentimentAnalysis(text);
  } catch (error) {
    console.warn('HF API Error:', error);
    return localSentimentAnalysis(text);
  }
}

// GET EMOTION EMOJI
function getEmotionEmoji(emotion) {
  const normalizedEmotion = emotion.toLowerCase().trim();
  
  // Direct match
  if (EMOTION_EMOJI_MAP[normalizedEmotion]) {
    return EMOTION_EMOJI_MAP[normalizedEmotion];
  }
  
  // Partial match
  for (const [key, emoji] of Object.entries(EMOTION_EMOJI_MAP)) {
    if (normalizedEmotion.includes(key) || key.includes(normalizedEmotion)) {
      return emoji;
    }
  }
  
  // Default
  return '😐';
}
