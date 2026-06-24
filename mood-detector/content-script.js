console.log('🚀 Content script loaded!');

try {
  // ============================================
  // CATEGORY DETECTION
  // ============================================
const CATEGORIES = {
    gaming: { keywords: ['game', 'gaming', 'games', 'play', 'player', 'xbox', 'playstation', 'steam', 'puzzle', 'adventure'], emoji: '🎮' },
    sports: { keywords: ['sports', 'sport', 'game', 'match', 'team', 'player', 'score', 'champion', 'football', 'basketball', 'tennis', 'soccer'], emoji: '⚽' },
    fitness: { keywords: ['gym', 'workout', 'exercise', 'fitness', 'training', 'muscle', 'cardio', 'yoga'], emoji: '💪' },
    health: { keywords: ['health', 'medical', 'doctor', 'hospital', 'medicine', 'disease', 'treatment', 'therapy'], emoji: '⚕️' },
    tech: { keywords: ['technology', 'coding', 'programming', 'software', 'ai', 'api', 'development', 'computer'], emoji: '💻' },
    news: { keywords: ['news', 'breaking', 'headline', 'article', 'report', 'announcement', 'story'], emoji: '📰' },
    entertainment: { keywords: ['movie', 'film', 'tv', 'show', 'music', 'concert', 'entertainment', 'actor', 'actress'], emoji: '🎬' },
    finance: { keywords: ['money', 'finance', 'bank', 'investment', 'stock', 'trading', 'price', 'profit'], emoji: '💰' },
    education: { keywords: ['education', 'learning', 'school', 'university', 'course', 'study', 'student', 'teacher'], emoji: '📚' },
    shopping: { keywords: ['shop', 'shopping', 'buy', 'sale', 'price', 'product', 'discount', 'store'], emoji: '🛒' },
    social: { keywords: ['facebook', 'twitter', 'instagram', 'social', 'post', 'follow', 'like', 'share'], emoji: '👥' },
    travel: { keywords: ['travel', 'trip', 'vacation', 'hotel', 'flight', 'destination', 'tour'], emoji: '✈️' },
    food: { keywords: ['food', 'restaurant', 'recipe', 'cooking', 'pizza', 'burger', 'cafe', 'dinner'], emoji: '🍔' },
    music: { keywords: ['music', 'song', 'artist', 'album', 'concert', 'band', 'spotify', 'radio'], emoji: '🎵' },
    weather: { keywords: ['weather', 'rain', 'snow', 'sunny', 'cloud', 'temperature', 'forecast'], emoji: '⛅' },
    jobs: { keywords: ['job', 'career', 'work', 'employment', 'company', 'salary', 'position'], emoji: '💼' },
    realestate: { keywords: ['real estate', 'house', 'apartment', 'rent', 'property', 'home'], emoji: '🏠' }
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

  // ============================================
  // EMOTION ANALYSIS
  // ============================================
  const HF_TOKEN = 'YOUR_HF_TOKEN_HERE';

  const EMOTION_EMOJI_MAP = {
    'joy': '😂', 'happy': '😊', 'love': '😍', 'excited': '😍', 'neutral': '😐',
    'surprise': '😱', 'fear': '😱', 'sadness': '😢', 'anger': '😤',
    'confident': '😎', 'grateful': '🤗', 'thoughtful': '🤔', 'worried': '😕',
    'motivated': '💪', 'celebration': '🎉', 'romantic': '💕'
  };

  function localSentimentAnalysis(text) {
    const lowerText = text.toLowerCase();
    let scores = { joy: 0, love: 0, motivated: 0, sad: 0, angry: 0, scared: 0 };

    scores.joy = (lowerText.match(/happy|joy|awesome|great|wonderful|amazing/g) || []).length;
    scores.love = (lowerText.match(/love|beautiful|lovely|gorgeous/g) || []).length * 2;
    scores.motivated = (lowerText.match(/exercise|workout|fitness|achieve|goal/g) || []).length;
    scores.sad = (lowerText.match(/sad|cry|tears|depressed|unhappy/g) || []).length;
    scores.angry = (lowerText.match(/angry|anger|rage|furious|hate/g) || []).length;
    scores.scared = (lowerText.match(/scared|fear|terror|horror/g) || []).length;

    let topEmotion = 'neutral';
    let topScore = 0;
    for (const [emotion, score] of Object.entries(scores)) {
      if (score > topScore) { topScore = score; topEmotion = emotion; }
    }

    return { emotion: topEmotion, score: Math.min(topScore / 5, 1) || 0.5 };
  }

  async function analyzeEmotionWithHF(text) {
    try {
      if (!text || text.length < 20) return localSentimentAnalysis(text);

      const response = await fetch("https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base", {
        headers: { Authorization: `Bearer ${HF_TOKEN}` },
        method: "POST",
        body: JSON.stringify({ inputs: text.substring(0, 512) }),
      });

      if (!response.ok) return localSentimentAnalysis(text);

      const result = await response.json();
      if (Array.isArray(result) && result[0] && Array.isArray(result[0])) {
        return { emotion: result[0][0].label.toLowerCase(), score: result[0][0].score };
      }

      return localSentimentAnalysis(text);
    } catch (error) {
      return localSentimentAnalysis(text);
    }
  }

  function getEmotionEmoji(emotion) {
    const e = emotion.toLowerCase().trim();
    if (EMOTION_EMOJI_MAP[e]) return EMOTION_EMOJI_MAP[e];
    for (const [key, emoji] of Object.entries(EMOTION_EMOJI_MAP)) {
      if (e.includes(key) || key.includes(e)) return emoji;
    }
    return '😐';
  }

  function selectFinalEmoji(emotion, categoryEmoji, emotionScore, categoryScore) {
    const emotionEmoji = getEmotionEmoji(emotion);
    if (categoryScore > 2) return categoryEmoji;
    if (emotion !== 'neutral' && emotionScore > 0.8) return emotionEmoji;
    if (categoryScore > 0) return categoryEmoji;
    return emotionEmoji;
  }

  async function analyzePageWithAI() {
    const text = document.body.innerText.substring(0, 1000);
    if (!text || text.length < 20) return;

    try {
      const { category, score: categoryScore } = detectCategory(text);
      const categoryEmoji = getCategoryEmoji(category);
      const { emotion, score: emotionScore } = await analyzeEmotionWithHF(text);
      const emotionEmoji = getEmotionEmoji(emotion);
      const finalEmoji = selectFinalEmoji(emotion, categoryEmoji, emotionScore, categoryScore);
      const emotionLabel = emotion.charAt(0).toUpperCase() + emotion.slice(1);

      chrome.storage.local.set({
        sentiment: emotion,
        category: category,
        score: emotionScore,
        emoji: finalEmoji,
        emotionLabel: emotionLabel,
        categoryEmoji: categoryEmoji,
        timestamp: new Date().getTime()
      });
    } catch (error) {
      console.error('Analysis error:', error);
    }
  }

  function injectAnimations() {
    if (document.getElementById('mood-detector-animations')) return;

    const style = document.createElement('style');
    style.id = 'mood-detector-animations';
    style.textContent = `
      @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.3); } }
      @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
      @keyframes rock { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
      @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      @keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
      @keyframes dance { 0%, 25%, 75%, 100% { transform: rotate(0deg) translateY(0); } 25% { transform: rotate(-8deg) translateY(-8px); } 75% { transform: rotate(8deg) translateY(-8px); } }
      @keyframes laugh { 0%, 100% { transform: scaleY(1); } 25% { transform: scaleX(0.95) scaleY(1.05); } 75% { transform: scaleX(1.05) scaleY(0.95); } }
      @keyframes vibrate { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } }
      @keyframes flip { 0%, 100% { transform: rotateY(0deg); } 50% { transform: rotateY(180deg); } }
      @keyframes fly { 0% { transform: translateY(0); } 25% { transform: translateY(-12px); } 50% { transform: translateY(-8px); } 75% { transform: translateY(-12px); } 100% { transform: translateY(0); } }
    `;
    document.head.appendChild(style);
  }

  function injectFloatingWidget() {
    if (document.getElementById('mood-detector-widget')) return;

    const widget = document.createElement('div');
    widget.id = 'mood-detector-widget';
    widget.style.cssText = `position: fixed; bottom: 20px; right: 20px; font-size: 50px; cursor: grab; user-select: none; z-index: 999999; line-height: 1; display: block; will-change: transform;`;

    const emoji = document.createElement('div');
    emoji.id = 'mood-emoji';
    emoji.textContent = '😐';
    emoji.style.cssText = `display: inline-block; position: relative;`;

    widget.appendChild(emoji);
    document.documentElement.appendChild(widget);

    startMoodUpdates(widget, emoji);
  }

  function startMoodUpdates(widget, emoji) {
    let lastEmoji = '😐';
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    widget.addEventListener('mousedown', (e) => {
      isDragging = true;
      widget.style.cursor = 'grabbing';
      const rect = widget.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      let x = e.clientX - offsetX;
      let y = e.clientY - offsetY;
      x = Math.max(0, Math.min(x, window.innerWidth - 60));
      y = Math.max(0, Math.min(y, window.innerHeight - 60));
      widget.style.left = x + 'px';
      widget.style.top = y + 'px';
      widget.style.bottom = 'auto';
      widget.style.right = 'auto';
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        widget.style.cursor = 'grab';
        const rect = widget.getBoundingClientRect();
        chrome.storage.local.set({ widgetPosition: { x: rect.left, y: rect.top } });
      }
    });

    const updateNow = () => {
      chrome.storage.local.get(['emoji', 'sentiment'], (data) => {
        const currentEmoji = data.emoji || '😐';

        if (currentEmoji !== lastEmoji) {
          lastEmoji = currentEmoji;
          emoji.textContent = currentEmoji;

          const animations = {
            '😂': 'laugh 0.5s infinite', '😊': 'bob 0.8s infinite', '😍': 'pulse 0.8s infinite',
            '😐': 'pulse 1.5s infinite', '😱': 'bounce 0.6s infinite', '😢': 'rock 0.8s infinite',
            '😤': 'vibrate 0.3s infinite', '😎': 'pulse 1s infinite', '🤗': 'pulse 1s infinite',
            '🤔': 'bob 1.2s infinite', '😕': 'rock 0.6s infinite', '💪': 'pulse 0.7s infinite',
            '🎉': 'spin 0.6s infinite', '💕': 'pulse 0.7s infinite', '⚕️': 'pulse 1.2s infinite',
            '💻': 'bob 0.5s infinite', '📰': 'flip 1s infinite', '🎬': 'dance 0.6s infinite',
            '💰': 'bounce 0.5s infinite', '📚': 'flip 1s infinite', '🛒': 'bob 0.8s infinite',
            '👥': 'dance 0.7s infinite', '✈️': 'fly 1s infinite', '⚽': 'bounce 0.6s infinite',
            '🍔': 'bob 0.6s infinite', '🎵': 'dance 0.5s infinite', '🎮': 'pulse 0.8s infinite',
            '⛅': 'bob 1.5s infinite', '💼': 'bob 1s infinite', '🏠': 'rock 0.7s infinite'
          };

          const animation = animations[currentEmoji] || 'pulse 1s infinite';
          emoji.style.animation = 'none';
          setTimeout(() => {
            emoji.style.animation = animation;
          }, 10);
        }
      });
    };

    updateNow();
    setInterval(updateNow, 500);
  }

  // ============================================
  // MESSAGE LISTENER FOR POPUP
  // ============================================
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    const widget = document.getElementById('mood-detector-widget');
    
    if (request.action === 'toggleEmoji' && widget) {
      widget.style.display = request.enabled ? 'block' : 'none';
      sendResponse({ success: true });
    } else {
      sendResponse({ success: false });
    }
  });


  async function initializeExtension() {
    injectAnimations();
    await analyzePageWithAI();
    setTimeout(() => {
      injectFloatingWidget();
    }, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initializeExtension();
    });
  } else {
    initializeExtension();
  }

} catch (error) {
  console.error('Error:', error);
}