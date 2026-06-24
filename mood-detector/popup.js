// Custom messages for each emoji
const messages = {
  '🎮': [
    'Gaming mode activated! Let\'s go! 🎮',
    'Time to level up! 🎮',
    'Ready to dominate! 🎮',
    'Game on, let\'s win this! 🎮'
  ],
  '⚽': [
    'Game on! Let\'s win this! ⚽',
    'Athletic vibes flowing! ⚽',
    'Champion energy incoming! ⚽',
    'Let\'s dominate the field! ⚽'
  ],
  '🛒': [
    'Going on a hell of a shopping spree! 🛒',
    'Retail therapy incoming! 🛒',
    'Shopping like there\'s no tomorrow! 🛒',
    'Let\'s get that deal! 🛒'
  ],
  '😊': [
    'Seems like you\'re fucking happy right now! 😊',
    'Pure joy mode activated! 😊',
    'On top of the world! 😊',
    'Life\'s fucking amazing! 😊'
  ],
  '😍': [
    'Feeling the love vibes! 😍',
    'Heart eyes activated! 😍',
    'Absolutely smitten! 😍',
    'In love with everything! 😍'
  ],
  '🎵': [
    'Music to my fucking ears! 🎵',
    'Vibing with the beat! 🎵',
    'Soundtrack of life! 🎵',
    'Lost in the music! 🎵'
  ],
  '😢': [
    'Rough day? Take it easy buddy 😢',
    'Let it out, you\'ll feel better 😢',
    'It\'s okay to feel sad 😢',
    'This too shall pass 😢'
  ],
  '😤': [
    'Fired up and ready to go! 😤',
    'Channeling that energy! 😤',
    'Passion overload! 😤',
    'Let\'s fucking do this! 😤'
  ],
  '💻': [
    'Code flows through your veins! 💻',
    'Tech genius mode on! 💻',
    'Debugging like a pro! 💻',
    'Innovation incoming! 💻'
  ],
  '📰': [
    'Staying informed and sharp! 📰',
    'Breaking news incoming! 📰',
    'Knowledge is power! 📰',
    'Stay woke! 📰'
  ],
  '🍔': [
    'Hungry and ready to feast! 🍔',
    'Foodie vibes activated! 🍔',
    'Time to satisfy that craving! 🍔',
    'Delicious shit incoming! 🍔'
  ],
  '📚': [
    'Learning like a boss! 📚',
    'Knowledge seeker mode on! 📚',
    'Smart as fuck! 📚',
    'Leveling up those skills! 📚'
  ],
  '💪': [
    'Gains incoming, baby! 💪',
    'Beast mode activated! 💪',
    'No pain, no gain! 💪',
    'Pump it up! 💪'
  ],
  '✈️': [
    'Wanderlust calling! ✈️',
    'Adventure awaits! ✈️',
    'Jet setter vibes! ✈️',
    'Explore the world! ✈️'
  ],
  '💰': [
    'Money moves incoming! 💰',
    'Getting those coins! 💰',
    'Financial goals crushing! 💰',
    'Bread is rising! 💰'
  ],
  '👥': [
    'Social butterfly mode on! 👥',
    'Connecting the dots! 👥',
    'People power activated! 👥',
    'Community vibes! 👥'
  ],
  '⛅': [
    'Chilling like the weather! ⛅',
    'Go with the flow! ⛅',
    'Peaceful vibes incoming! ⛅',
    'Serenity mode activated! ⛅'
  ],
  '⚕️': [
    'Wellness is wealth! ⚕️',
    'Taking care of yourself! ⚕️',
    'Health first, always! ⚕️',
    'Healing vibes flowing! ⚕️'
  ],
  '🏠': [
    'Home sweet home! 🏠',
    'Building your empire! 🏠',
    'Dream home loading! 🏠',
    'Cozy vibes incoming! 🏠'
  ],
  '💼': [
    'Business casual mode! 💼',
    'Getting that promotion! 💼',
    'Career goals activated! 💼',
    'Crushing it at work! 💼'
  ],
  '😐': [
    'Just vibing, keeping it chill 😐',
    'Taking it easy 😐',
    'Peaceful and centered 😐',
    'All good, all chill 😐'
  ]
};

let messageIndex = {};
let updateInterval;

function getNextMessage(emoji) {
  if (!messageIndex[emoji]) {
    messageIndex[emoji] = 0;
  }
  
  const emojiMessages = messages[emoji] || messages['😐'];
  const msg = emojiMessages[messageIndex[emoji]];
  
  messageIndex[emoji] = (messageIndex[emoji] + 1) % emojiMessages.length;
  
  return msg;
}

function updatePopup() {
  chrome.storage.local.get(['emoji', 'sentiment', 'disabledSites'], (data) => {
    const emoji = data.emoji || '😐';
    const message = getNextMessage(emoji);
    
    document.getElementById('emoji').textContent = emoji;
    document.getElementById('message').textContent = message;
    
    // Check if disabled for this site
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]) return;
      
      const currentSite = new URL(tabs[0].url).hostname;
      const disabledSites = data.disabledSites || [];
      const isDisabled = disabledSites.includes(currentSite);
      const toggle = document.getElementById('disableToggle');
      
      if (isDisabled) {
        toggle.classList.add('active');
      } else {
        toggle.classList.remove('active');
      }
    });
  });
}

document.getElementById('disableToggle').addEventListener('click', function() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) return;
    
    const currentSite = new URL(tabs[0].url).hostname;
    
    chrome.storage.local.get(['disabledSites'], (data) => {
      let disabledSites = data.disabledSites || [];
      
      if (disabledSites.includes(currentSite)) {
        disabledSites = disabledSites.filter(site => site !== currentSite);
      } else {
        disabledSites.push(currentSite);
      }
      
      chrome.storage.local.set({ disabledSites }, () => {
        this.classList.toggle('active');
        
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'toggleEmoji',
          enabled: !disabledSites.includes(currentSite)
        });
      });
    });
  });
});

// Update on load
updatePopup();

// Update every 3 seconds (change message every 3 seconds)
if (updateInterval) clearInterval(updateInterval);
updateInterval = setInterval(updatePopup, 3000);