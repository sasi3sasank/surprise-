// Screen Management
let screens = document.querySelectorAll(".screen");
let currentScreen = 0;

// Add active class to first screen (only when screens exist)
if (screens.length > 0) {
  screens[0].classList.add("active");
}

function goToScreen(screenIndex) {
  if (screenIndex >= 0 && screenIndex < screens.length) {
    screens[currentScreen].classList.remove("active");
    currentScreen = screenIndex;
    screens[currentScreen].classList.add("active");
    // If we reached the last screen, show final overlay
    if (currentScreen === screens.length - 1) {
      try { showFinalOverlay(); } catch (e) { /* ignore */ }
    }
  }
}

// ===== MUSIC CONTROL =====
const bgm = document.getElementById("bgm");
const musicToggle = document.getElementById("musicToggle");
let musicPlaying = false;

// Auto-play music when page loads
window.addEventListener("load", () => {
  setTimeout(() => {
    if (bgm && !musicPlaying) {
      bgm.play().catch(err => console.log("Autoplay prevented:", err));
      if (musicToggle) {
        musicToggle.classList.add("playing");
      }
      musicPlaying = true;
    }
  }, 500);
});

// Allow user to toggle music
if (musicToggle && bgm) {
  musicToggle.addEventListener("click", () => {
    if (musicPlaying) {
      bgm.pause();
      musicToggle.classList.remove("playing");
      musicPlaying = false;
    } else {
      bgm.play().catch(err => console.log("Autoplay prevented:", err));
      musicToggle.classList.add("playing");
      musicPlaying = true;
    }
  });

  // Try to autoplay on first click
  document.addEventListener("click", () => {
    if (!musicPlaying) {
      bgm.play().catch(err => console.log("Autoplay prevented:", err));
      if (musicToggle) {
        musicToggle.classList.add("playing");
      }
      musicPlaying = true;
    }
  }, { once: true });
}

/* Create soft floating hearts across pages */
function createFloatingHearts() {
  const container = document.getElementById('heartContainer') || (function(){
    const d = document.createElement('div');
    d.className = 'heart-container';
    d.id = 'heartContainer';
    document.body.appendChild(d);
    return d;
  })();

  // make a steady stream of floating hearts with premium glow
  const heartEmojis = ['💖','💕','❤️','💗','💘','💞'];
  setInterval(() => {
    try {
      const h = document.createElement('div');
      h.className = 'heart';
      h.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
      const left = Math.random() * 100;
      const delay = Math.random() * 1;
      const dur = 6 + Math.random() * 8;
      h.style.left = left + '%';
      h.style.bottom = (Math.random() * 10 + 2) + '%';
      h.style.animationDuration = dur + 's';
      h.style.animationDelay = delay + 's';
      h.style.opacity = 0.8 - Math.random() * 0.5;
      h.style.filter = 'drop-shadow(0 0 8px rgba(255,107,157,0.6))';
      h.style.fontSize = (24 + Math.random() * 12) + 'px';
      container.appendChild(h);
      setTimeout(() => { try { h.remove(); } catch (e) {} }, (dur + 1) * 1000);
    } catch (e) { /* safe */ }
  }, 600);
}

/* Final overlay display */
function showFinalOverlay() {
  if (document.getElementById('finalOverlay')) return;

  const overlay = document.createElement('div');
  overlay.className = 'final-overlay show';
  overlay.id = 'finalOverlay';

  const card = document.createElement('div');
  card.className = 'final-card';

  const img = document.createElement('img');
  // Try svg first (created by the enhancer), then jpg, then remote fallback
  img.src = 'assets/final_photo.svg';
  img.onerror = function() {
    img.onerror = null;
    img.src = 'assets/final_photo.jpg';
    img.onerror = function() {
      img.onerror = null;
      img.src = 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1200&auto=format&fit=crop&q=80';
    };
  };
  img.alt = 'A special moment';

  const title = document.createElement('div');
  title.className = 'final-title';
  title.innerText = "With all my love — The End 💕";

  card.appendChild(img);
  card.appendChild(title);
  overlay.appendChild(card);
  document.body.appendChild(overlay);
  // small confetti burst behind the final card
  try{
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height/2;
    burstConfetti(cx, cy, 60);
  }catch(e){}

  // add premium animation
  gsap.fromTo(overlay,{opacity:0},{opacity:1,duration:0.5,ease:'power2.out'});
  gsap.fromTo(card,{scale:0.85,y:30,opacity:0},{scale:1,y:0,opacity:1,duration:0.7,ease:'back.out(1.3)',delay:0.2});

  // Tap to dismiss or close after a few seconds
  const endingAudio = document.createElement('audio');
  endingAudio.id = 'endingAudio';
  endingAudio.volume = 0.45;
  endingAudio.autoplay = false;
  endingAudio.loop = false;
  // try local then fallback remote
  endingAudio.src = 'assets/ending.mp3';
  overlay.appendChild(endingAudio);

  overlay.addEventListener('click', () => {
    try { endingAudio.pause(); endingAudio.currentTime = 0; } catch(e){}
    overlay.classList.remove('show');
    setTimeout(() => { try { overlay.remove(); } catch(e){} }, 600);
  });

  // attempt play but ignore autoplay blocks
  endingAudio.play().catch(() => {
    try {
      endingAudio.src = 'https://assets.mixkit.co/active_storage/sfx/preview/mixkit-animated-love-heart-2858.mp3';
      endingAudio.play().catch(() => {});
    } catch (e) {}
  });
}

// initialize floating hearts on all pages
createFloatingHearts();

// ===== SCREEN 1: HOLD LOGIC =====
const holdBox = document.querySelector(".hold-box");
const progressRing = document.querySelector(".progress-ring");
let holdTimer;
let cardsRevealed = 0;

function startHold() {
  progressRing.classList.add("filling");
  holdTimer = setTimeout(() => {
    goToScreen(1);
    resetCards();
  }, 2000);
}

function stopHold() {
  clearTimeout(holdTimer);
  progressRing.classList.remove("filling");
}

if (holdBox) {
  holdBox.addEventListener("mousedown", startHold);
  holdBox.addEventListener("mouseup", stopHold);
  holdBox.addEventListener("mouseleave", stopHold);
  
  holdBox.addEventListener("touchstart", (e) => {
    e.preventDefault();
    startHold();
  });
  holdBox.addEventListener("touchend", (e) => {
    e.preventDefault();
    stopHold();
  });
}

// ===== SCREEN 2: CARDS LOGIC =====
const messages = [
  "Every moment with you is precious 💕",
  "You make my life complete ✨",
  "Forever grateful for you 🌟"
];

let currentCardIndex = 0;

function resetCards() {
  cardsRevealed = 0;
  currentCardIndex = 0;
  document.querySelectorAll(".card").forEach(card => {
    card.classList.remove("revealed");
    card.style.opacity = "1";
    card.style.transform = "scale(1)";
  });
}

// Create sparkle effect
function createSparkles(x, y) {
  for (let i = 0; i < 20; i++) {
    const sparkle = document.createElement("div");
    sparkle.style.position = "fixed";
    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";
    sparkle.style.width = "8px";
    sparkle.style.height = "8px";
    sparkle.style.backgroundColor = ["#ff6b9d", "#ffd700", "#ffffff"][Math.floor(Math.random() * 3)];
    sparkle.style.borderRadius = "50%";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "500";
    sparkle.style.boxShadow = "0 0 10px currentColor";
    
    document.body.appendChild(sparkle);
    
    const angle = (Math.PI * 2 * i) / 15;
    const velocity = Math.random() * 8 + 4;
    let vx = Math.cos(angle) * velocity;
    let vy = Math.sin(angle) * velocity;
    let life = 1;
    
    const animate = () => {
      life -= 0.02;
      sparkle.style.opacity = life;
      sparkle.style.transform = `translate(${vx}px, ${vy}px)`;
      
      vx *= 0.98;
      vy *= 0.98;
      vy += 0.2;
      
      if (life > 0) {
        requestAnimationFrame(animate);
      } else {
        sparkle.remove();
      }
    };
    
    requestAnimationFrame(animate);
  }
}

/* Burst confetti - creates colorful falling confetti pieces */
function burstConfetti(x, y, count = 40) {
  // Premium vibrant colors
  const colors = ['#ff6b9d','#ffd166','#ff1493','#ff69b4','#c44569','#ffb6c1','#ffd700','#ff85a1','#9be7ff','#e0aaff'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const color = colors[Math.floor(Math.random() * colors.length)];
    el.style.background = color;
    el.style.boxShadow = `0 0 8px ${color}`;
    el.style.left = (x + (Math.random() * 160 - 80)) + 'px';
    el.style.top = (y + (Math.random() * 60 - 30)) + 'px';
    el.style.transform = `rotate(${Math.random()*360}deg) translateY(0px)`;
    el.style.opacity = '1';
    el.style.zIndex = 2500;
    document.body.appendChild(el);

    const vx = (Math.random() - 0.5) * 12;
    const vy = - (Math.random() * 14 + 8);
    const rot = (Math.random() - 0.5) * 40;
    let life = 1;

    const anim = () => {
      life -= 0.018;
      const dx = vx * (1 - life) * 7;
      const dy = (vy * (1 - life) * 7) + ( (1 - life) * 90 );
      el.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot * (1 - life)}deg) scale(${0.7 + Math.random()*0.8})`;
      el.style.opacity = Math.max(0, life * 1.2);
      if (life > 0) requestAnimationFrame(anim);
      else try{ el.remove(); }catch(e){}
    };
    requestAnimationFrame(anim);
  }
}

// enhance visuals on key actions
function addLoveBurstAt(x, y){
  try{ createSparkles(x,y); burstConfetti(x,y,36); }catch(e){}
}

document.querySelectorAll(".card").forEach((card, index) => {
  card.addEventListener("click", function(e) {
    if (!this.classList.contains("revealed")) {
      this.classList.add("revealed");
      
      // Add sparkle + confetti burst on click
      createSparkles(e.pageX, e.pageY);
      burstConfetti(e.pageX, e.pageY, 30);
      
      // Scale animation
      this.style.animation = "cardPop 0.6s ease-out";
      
      // Show message with animation
      const messagesDiv = document.querySelector(".messages");
      if (messagesDiv) {
        messagesDiv.classList.remove("hidden");
        const messageText = messagesDiv.querySelector(".message-text");
        const messageEmoji = messagesDiv.querySelector(".message-emoji");
        
        if (messageText) {
          messageText.textContent = messages[index];
          messageText.style.animation = "none";
          setTimeout(() => {
            messageText.style.animation = "popIn 0.6s ease-out";
          }, 10);
        }
        
        if (messageEmoji) {
          messageEmoji.style.animation = "none";
          setTimeout(() => {
            messageEmoji.style.animation = "heartBeat 0.6s ease-out";
          }, 10);
        }
      }
      
      cardsRevealed++;
      
      // Show next button when all cards are revealed
      if (cardsRevealed === 3) {
        const nextBtn = screens[1].querySelector(".next-btn");
        if (nextBtn) {
          nextBtn.classList.remove("hidden");
          nextBtn.style.animation = "slideInUp 0.6s ease-out";
        }
      }
    }
  });
});
