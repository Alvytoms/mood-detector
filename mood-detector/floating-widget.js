class FloatingMoodWidget {
  constructor() {
    this.widget = document.getElementById('mood-floating-widget');
    this.emoji = document.getElementById('mood-emoji');
    this.tearsContainer = document.getElementById('tears-container');
    this.moodDisplay = document.getElementById('mood-display');
    this.scoreDisplay = document.getElementById('score-display');
    this.widgetInfo = document.getElementById('widget-info');
    
    this.isDragging = false;
    this.offsetX = 0;
    this.offsetY = 0;
    this.currentMood = 'neutral';
    this.currentScore = 0;
    
    this.init();
  }

  init() {
    this.loadPosition();
    this.setupDragging();
    this.setupHover();
    this.startMoodUpdates();
    this.createTears();
  }

  // LOAD SAVED POSITION
  loadPosition() {
    chrome.storage.local.get(['widgetPosition'], (data) => {
      if (data.widgetPosition) {
        const pos = data.widgetPosition;
        this.widget.style.bottom = pos.bottom + 'px';
        this.widget.style.right = pos.right + 'px';
        this.widget.style.left = 'auto';
      }
    });
  }

  // SAVE POSITION
  savePosition() {
    const rect = this.widget.getBoundingClientRect();
    const bottom = window.innerHeight - rect.bottom;
    const right = window.innerWidth - rect.right;
    
    chrome.storage.local.set({
      widgetPosition: { bottom, right }
    });
  }

  // SETUP DRAGGING
  setupDragging() {
    this.widget.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.widget.classList.add('dragging');
      
      const rect = this.widget.getBoundingClientRect();
      this.offsetX = e.clientX - rect.left;
      this.offsetY = e.clientY - rect.top;
    });

    document.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;

      let x = e.clientX - this.offsetX;
      let y = e.clientY - this.offsetY;

      // Keep widget in viewport
      x = Math.max(0, Math.min(x, window.innerWidth - this.widget.offsetWidth));
      y = Math.max(0, Math.min(y, window.innerHeight - this.widget.offsetHeight));

      this.widget.style.left = x + 'px';
      this.widget.style.top = y + 'px';
      this.widget.style.bottom = 'auto';
      this.widget.style.right = 'auto';
    });

    document.addEventListener('mouseup', () => {
      if (this.isDragging) {
        this.isDragging = false;
        this.widget.classList.remove('dragging');
        this.savePosition();
      }
    });
  }

  // SHOW INFO ON HOVER
  setupHover() {
    this.widget.addEventListener('mouseenter', () => {
      this.widgetInfo.style.display = 'block';
    });

    this.widget.addEventListener('mouseleave', () => {
      this.widgetInfo.style.display = 'none';
    });
  }

  // CREATE TEARS FOR SAD EMOTION
  createTears() {
    // Create initial tears structure
    const leftTear = document.createElement('div');
    leftTear.className = 'tear left-eye';
    this.tearsContainer.appendChild(leftTear);

    const rightTear = document.createElement('div');
    rightTear.className = 'tear right-eye';
    this.tearsContainer.appendChild(rightTear);
  }

  // UPDATE MOOD IN REAL TIME
  startMoodUpdates() {
    // Update every 2 seconds
    setInterval(() => {
      chrome.storage.local.get(['sentiment', 'score'], (data) => {
        const mood = data.sentiment || 'neutral';
        const score = data.score || 0;

        if (mood !== this.currentMood || score !== this.currentScore) {
          this.updateMood(mood, score);
          this.currentMood = mood;
          this.currentScore = score;
        }
      });
    }, 2000);
  }

  // UPDATE MOOD AND ANIMATIONS
  updateMood(mood, score) {
    // Remove old mood classes
    this.widget.classList.remove('positive', 'negative', 'neutral');
    
    // Add new mood class
    this.widget.classList.add(mood);

    // Update emoji
    if (mood === 'positive') {
      this.emoji.textContent = '😂';
    } else if (mood === 'negative') {
      this.emoji.textContent = '😢';
    } else {
      this.emoji.textContent = '😐';
    }

    // Update display info
    this.moodDisplay.textContent = mood.charAt(0).toUpperCase() + mood.slice(1);
    this.scoreDisplay.textContent = `Score: ${score}`;

    // Control tears visibility
    if (mood === 'negative') {
      this.tearsContainer.style.display = 'block';
    } else {
      this.tearsContainer.style.display = 'none';
    }
  }

  // TOGGLE WIDGET VISIBILITY
  toggleWidget() {
    this.widget.classList.toggle('hidden');
    const isHidden = this.widget.classList.contains('hidden');
    chrome.storage.local.set({ widgetHidden: isHidden });
  }
}

// START WIDGET WHEN PAGE LOADS
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new FloatingMoodWidget();
  });
} else {
  new FloatingMoodWidget();
}