# Mood Detector Pro

Advanced emotion detection Chrome extension with AI-powered sentiment analysis.

![Mood Detector Pro](https://img.shields.io/badge/version-3.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Chrome](https://img.shields.io/badge/chrome-extension-red)

## 🎭 Features

✨ **17+ Category Detection**
- Gaming 🎮 | Sports ⚽ | Shopping 🛒 | Entertainment 🎬 | Tech 💻
- News 📰 | Finance 💰 | Education 📚 | Food 🍔 | Music 🎵
- Travel ✈️ | Jobs 💼 | Health ⚕️ | Fitness 💪 | Weather ⛅
- Social 👥 | Real Estate 🏠

🤖 **AI-Powered Emotion Analysis**
- Real-time sentiment detection using HuggingFace API
- Local fallback analysis when offline
- Confidence scoring
- 7+ emotion detection (joy, love, anger, sadness, fear, neutral, surprise)

🎨 **Beautiful Interactive UI**
- Dark theme popup with smooth animations
- Draggable floating emoji widget
- Custom messages for each emotion/category
- Smooth pulse, bounce, dance, and spin animations
- Persistent widget positioning

⚙️ **Smart Settings**
- Toggle emoji on/off per website
- One-click disable for specific sites
- Auto-analysis on every page load
- Real-time mood updates

## 📥 Installation

### Option 1: Manual Installation (Developer Mode)

1. **Clone the repository**
```bash
   git clone https://github.com/alvytoms/mood-detector.git
   cd mood-detector
```

2. **Get HuggingFace API Token**
   - Sign up at: https://huggingface.co
   - Get your API token: https://huggingface.co/settings/tokens

3. **Add Your API Token**
   - Open `content-script.js`
   - Find: `const HF_TOKEN = 'YOUR_HF_TOKEN_HERE';`
   - Replace with your actual token

4. **Load in Chrome**
   - Go to: `chrome://extensions/`
   - Enable **"Developer mode"** (toggle in top right)
   - Click **"Load unpacked"**
   - Select the `mood-detector` folder
   - Done! 🎉

5. **Start Using**
   - Visit any website
   - Click the extension icon to see your mood
   - Draggable emoji appears in bottom-right corner

## 🎮 How It Works

1. **Page Analysis** - Reads first 1000 characters of page content
2. **Category Detection** - Matches keywords to 17+ categories
3. **Emotion Detection** - Uses AI to analyze sentiment
4. **Display Result** - Shows animated emoji with custom message
5. **Persist Data** - Saves mood and widget position

## 😊 Emoji & Messages

Every emotion has its own personality with custom messages!

### Gaming
- 🎮 "Gaming mode activated! Let's go!"
- 🎮 "Time to level up!"
- 🎮 "Ready to dominate!"

### Shopping
- 🛒 "Going on a hell of a shopping spree!"
- 🛒 "Retail therapy incoming!"
- 🛒 "Shopping like there's no tomorrow!"

### Happy
- 😊 "Seems like you're fucking happy right now!"
- 😊 "Pure joy mode activated!"
- 😊 "On top of the world!"

### Music
- 🎵 "Music to my fucking ears!"
- 🎵 "Vibing with the beat!"
- 🎵 "Lost in the music!"

### Fitness
- 💪 "Gains incoming, baby!"
- 💪 "Beast mode activated!"
- 💪 "No pain, no gain!"

...and many more! 

## ⚙️ Technologies

- **Chrome Extension API** - ManifestV3
- **HuggingFace API** - j-hartmann/emotion-english-distilroberta-base model
- **Vanilla JavaScript** - No frameworks/dependencies
- **HTML/CSS** - Dark theme design

## 🎯 Supported Emotions

| Emoji | Emotion | Animation |
|-------|---------|-----------|
| 😂 | Joy | Laugh |
| 😊 | Happy | Bob |
| 😍 | Love | Pulse |
| 😤 | Anger | Vibrate |
| 😢 | Sadness | Rock |
| 😱 | Fear | Bounce |
| 😐 | Neutral | Pulse |

## 🛠️ Customization

### Change Message Update Speed
In `popup.js`, find:
```javascript
updateInterval = setInterval(updatePopup, 3000);
```
Change `3000` to your preferred milliseconds:
- `2000` = 2 seconds
- `5000` = 5 seconds
- `10000` = 10 seconds

### Add Custom Messages
In `popup.js`, add to the `messages` object:
```javascript
'🎨': [
  'Creating masterpieces! 🎨',
  'Design mode activated! 🎨',
]
```

### Add New Categories
In `content-script.js`, add to `CATEGORIES`:
```javascript
design: { 
  keywords: ['design', 'ui', 'ux', 'creative', 'art'], 
  emoji: '🎨' 
}
```

## 🐛 Known Issues

- HuggingFace API may timeout on very slow connections (falls back to local analysis)
- Very short pages (<20 characters) won't be analyzed
- Widget position resets on page refresh
- Some websites may block content analysis due to security restrictions

## 🚀 Future Features

- 📊 Analytics dashboard with mood history
- 📈 Weekly mood charts and statistics
- 🔔 Browser notifications
- ☁️ Cloud sync across devices
- 🎯 Mood-based productivity tips
- 📱 Mobile companion app
- 🌍 Multi-language support

## 🤝 Contributing

Found a bug? Want to improve it? Contributions welcome!

1. Fork the repo
2. Create a branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

MIT License - Feel free to use, modify, and distribute!

See [LICENSE](LICENSE) file for details.

## 🙋 About

**Built by:** Alvy Toms

**Education:** Computer Systems Technology Student
- Sheridan College (Graduating September 2026)
- Software Development & Network Engineering Stream

**Links:**
- 🐙 GitHub: [@alvytoms](https://github.com/alvytoms)
- 💼 Portfolio: [alvytoms.github.io/Portfolio](https://alvytoms.github.io/Portfolio)

## ⭐ Show Your Support

If you like Mood Detector Pro:
- ⭐ Star this repository
- 🐛 Report bugs via GitHub Issues
- 💡 Suggest features
- 📢 Share with friends

---

**Made with ❤️ by Alvy Toms**

*"Detect your mood, understand your vibe!"* 🎭✨
