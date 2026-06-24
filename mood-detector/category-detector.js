// CATEGORY DETECTION SYSTEM
const CATEGORIES = {
  fitness: {
    keywords: ['gym', 'workout', 'exercise', 'fitness', 'training', 'muscle', 'cardio', 'weights', 'yoga', 'pilates', 'running', 'jogging', 'strength', 'nutrition', 'diet', 'calories', 'protein', 'bodybuilding'],
    emoji: '💪'
  },
  health: {
    keywords: ['health', 'medical', 'doctor', 'hospital', 'medicine', 'disease', 'treatment', 'symptoms', 'therapy', 'mental health', 'wellness', 'diet', 'nutrition', 'sleep', 'exercise'],
    emoji: '⚕️'
  },
  tech: {
    keywords: ['technology', 'coding', 'programming', 'software', 'hardware', 'ai', 'machine learning', 'algorithm', 'debug', 'error', 'javascript', 'python', 'development', 'server', 'database', 'api', 'web development'],
    emoji: '💻'
  },
  news: {
    keywords: ['news', 'breaking', 'headline', 'article', 'report', 'announcement', 'statement', 'press release', 'latest', 'update', 'event', 'incident', 'story'],
    emoji: '📰'
  },
  entertainment: {
    keywords: ['movie', 'film', 'tv', 'show', 'entertainment', 'celebrity', 'actor', 'actress', 'music', 'concert', 'comedy', 'drama', 'series', 'netflix', 'youtube'],
    emoji: '🎬'
  },
  finance: {
    keywords: ['money', 'finance', 'bank', 'investment', 'stock', 'crypto', 'bitcoin', 'trading', 'economy', 'market', 'price', 'profit', 'loss', 'income', 'tax', 'loan'],
    emoji: '💰'
  },
  education: {
    keywords: ['education', 'learning', 'school', 'university', 'college', 'course', 'study', 'tutorial', 'lesson', 'student', 'teacher', 'exam', 'test', 'grade', 'assignment'],
    emoji: '📚'
  },
  shopping: {
    keywords: ['shop', 'shopping', 'buy', 'sale', 'price', 'product', 'discount', 'offer', 'store', 'amazon', 'ebay', 'cart', 'checkout', 'payment', 'delivery'],
    emoji: '🛒'
  },
  social: {
    keywords: ['facebook', 'twitter', 'instagram', 'tiktok', 'snapchat', 'linkedin', 'social media', 'post', 'like', 'comment', 'share', 'follow', 'friend', 'message'],
    emoji: '👥'
  },
  travel: {
    keywords: ['travel', 'trip', 'vacation', 'tour', 'hotel', 'flight', 'destination', 'explore', 'adventure', 'beach', 'mountain', 'city', 'airport'],
    emoji: '✈️'
  },
  sports: {
    keywords: ['sports', 'game', 'match', 'team', 'player', 'score', 'championship', 'league', 'football', 'basketball', 'tennis', 'cricket', 'soccer'],
    emoji: '⚽'
  },
  food: {
    keywords: ['food', 'restaurant', 'recipe', 'cooking', 'chef', 'pizza', 'burger', 'dessert', 'cake', 'coffee', 'drink', 'meal', 'lunch', 'dinner', 'breakfast'],
    emoji: '🍔'
  },
  music: {
    keywords: ['music', 'song', 'artist', 'album', 'spotify', 'concert', 'band', 'guitar', 'piano', 'singer', 'melody', 'beat', 'rhythm', 'lyrics'],
    emoji: '🎵'
  },
  gaming: {
    keywords: ['game', 'gaming', 'player', 'level', 'score', 'win', 'challenge', 'play', 'xbox', 'playstation', 'steam', 'rpg', 'shooter', 'multiplayer'],
    emoji: '🎮'
  },
  weather: {
    keywords: ['weather', 'rain', 'snow', 'sunny', 'cloud', 'temperature', 'forecast', 'storm', 'wind', 'humidity', 'climate'],
    emoji: '⛅'
  },
  jobs: {
    keywords: ['job', 'career', 'work', 'employment', 'resume', 'interview', 'hiring', 'company', 'salary', 'position', 'application', 'office', 'business'],
    emoji: '💼'
  },
  realestate: {
    keywords: ['real estate', 'house', 'apartment', 'rent', 'buy', 'property', 'mortgage', 'lease', 'landlord', 'tenant', 'home', 'building'],
    emoji: '🏠'
  },
  relationships: {
    keywords: ['love', 'relationship', 'dating', 'marriage', 'family', 'friend', 'couple', 'boyfriend', 'girlfriend', 'husband', 'wife', 'romance'],
    emoji: '💕'
  },
  religion: {
    keywords: ['religion', 'god', 'church', 'spiritual', 'faith', 'prayer', 'holy', 'sacred', 'scripture', 'bible', 'jesus', 'buddha', 'islam'],
    emoji: '🙏'
  },
  politics: {
    keywords: ['politics', 'government', 'election', 'vote', 'president', 'minister', 'parliament', 'law', 'policy', 'political', 'campaign'],
    emoji: '🏛️'
  }
};

function detectCategory(text) {
  const lowerText = text.toLowerCase();
  let topCategory = 'general';
  let topScore = 0;

  for (const [category, data] of Object.entries(CATEGORIES)) {
    let score = 0;
    data.keywords.forEach(keyword => {
      const regex = new RegExp('\\b' + keyword + '\\b', 'g');
      score += (lowerText.match(regex) || []).length;
    });

    if (score > topScore) {
      topScore = score;
      topCategory = category;
    }
  }

  return { category: topCategory, score: topScore };
}

function getCategoryEmoji(category) {
  return CATEGORIES[category]?.emoji || '📄';
}