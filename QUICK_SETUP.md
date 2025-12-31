# 🎯 Quick Reference - Customization Guide

## 🎵 Change Music (2 minutes)

**Find line 14 in `index.html`:**
```html
<source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg">
```

**Replace with your music URL:**
```html
<source src="YOUR_MUSIC_LINK_HERE" type="audio/mpeg">
```

🎼 Music sites: Pixabay.com/music, Freepik.com/music

---

## 🖼️ Add Your Photos (5 minutes)

**Screen 5 - Happy Memories (4 photos needed)**

**Find in `index.html` around line 190-210:**

Photo 1:
```html
<div class="photo-placeholder" style="background-image: url('PHOTO1_URL');">
```

Photo 2:
```html
<div class="photo-placeholder" style="background-image: url('PHOTO2_URL');">
```

Photo 3:
```html
<div class="photo-placeholder" style="background-image: url('PHOTO3_URL');">
```

Photo 4:
```html
<div class="photo-placeholder" style="background-image: url('PHOTO4_URL');">
```

✅ Use local files: `url('photo1.jpg')` if file is in same folder
✅ Use URLs: `url('https://imgur.com/...')`

---

## 💬 Change Messages (3 minutes)

**Screen 2 - Beautiful Memories Cards**

**Find in `script.js` around line 92:**
```javascript
const messages = [
  "Every moment with you is precious 💕",
  "You make my life complete ✨",
  "Forever grateful for you 🌟"
];
```

**Edit each message:**
```javascript
const messages = [
  "Your custom message 1",
  "Your custom message 2",
  "Your custom message 3"
];
```

---

## 📸 Change Photo Captions (2 minutes)

**Find in `index.html` around line 210-214:**

```html
<p class="photo-caption">"The day everything felt right"</p>
<p class="photo-caption">"Laughter we didn't plan"</p>
<p class="photo-caption">"Memories that stayed"</p>
<p class="photo-caption">"Moments that matter most"</p>
```

**Change to your captions:**
```html
<p class="photo-caption">"Our first adventure"</p>
<p class="photo-caption">"That unforgettable night"</p>
<p class="photo-caption">"When you made me smile"</p>
<p class="photo-caption">"My favorite moment with you"</p>
```

---

## 🎪 Change Special Moments (Screen 3)

**Find in `index.html` around line 136-168:**

**Moment 1 - Change both lines:**
```html
<h4>First Meet</h4>
<p>The day everything started... 🌟</p>
```

**Moment 2 - Change both lines:**
```html
<h4>Long Talks</h4>
<p>Hours of conversations that meant everything 💬</p>
```

**Moment 3 - Change both lines:**
```html
<h4>Small Wins</h4>
<p>Celebrating every little victory together 🎉</p>
```

**Moment 4 - Change both lines:**
```html
<h4>Late Night Chats</h4>
<p>Midnight conversations under the stars 🌙</p>
```

---

## 💫 Change Amazing Times Quote (Screen 4)

**Find in `index.html` around line 177-179:**

```html
<p class="quote-text">"Some moments didn't need photos,</p>
<p class="quote-text">they live perfectly in memory."</p>
```

**Change to your quote:**
```html
<p class="quote-text">"Your custom quote line 1,</p>
<p class="quote-text">your custom quote line 2."</p>
```

---

## 📊 Change Statistics (Screen 6)

**Find in `index.html` around line 253-275:**

```html
<div class="stat-number">365</div>
<p>Days together this year</p>

<div class="stat-number">∞</div>
<p>Memories created</p>

<div class="stat-number">100%</div>
<p>Worth it</p>
```

**Change the numbers and text:**
```html
<div class="stat-number">150</div>
<p>Days since we met</p>

<div class="stat-number">∞</div>
<p>Times I think of you</p>

<div class="stat-number">💯</div>
<p>How much I love you</p>
```

---

## 🎨 Change Colors

**Find in `style.css` - Line 7:**
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Main color hex codes to customize:**
- `#667eea` - Light purple
- `#764ba2` - Dark purple  
- `#ff6b9d` - Light pink
- `#c44569` - Dark pink
- `#ffd700` - Gold

**Color combinations:**
- Red Romance: `#ff1744` to `#c41c3b`
- Ocean Blue: `#0077be` to `#00d4ff`
- Forest Green: `#1b4332` to `#2d6a4f`
- Sunset: `#ff6b35` to `#f7931e`

---

## 🎬 Final Gift Message (Screen 8)

**Find in `index.html` around line 318:**

```html
<h3>Happy New Year 2026! 🎆</h3>
<p><strong>No matter where life takes us,<br>these moments will always stay.</strong></p>
<p>Here's to more smiles, more growth,<br>and a beautiful year ahead.</p>
```

**Customize this message:**
```html
<h3>Your Custom Title! ✨</h3>
<p><strong>Your heartfelt message here</strong></p>
<p>Final thoughts or promise</p>
```

---

## ⏱️ Time Estimates

- 🎵 Change music: **2 min**
- 🖼️ Add photos: **5 min**
- 💬 Change messages: **3 min**
- 📸 Update captions: **2 min**
- 🎪 Edit moments: **3 min**
- 💫 Edit quote: **1 min**
- 📊 Change stats: **2 min**
- 🎨 Change colors: **3 min**

**Total customization time: ~20 minutes!**

---

## ✅ Testing Checklist

After customizing:
- [ ] All photos load correctly
- [ ] Music plays automatically
- [ ] All text displays properly
- [ ] Colors look good
- [ ] Animations work smoothly
- [ ] Navigate through all 8 screens
- [ ] Click cards and test interactions
- [ ] Test on phone/mobile device

---

## 🆘 Quick Fixes

**Images not showing?**
- Use absolute URLs instead of file names
- Check image file exists in folder
- Try refresh (Ctrl+R)

**Text looks weird?**
- Make sure you didn't break quotes (' or ")
- Check for matching closing tags
- Save file as .html (not .txt)

**Colors not changing?**
- Search for the exact hex code
- Make sure you're in style.css not HTML
- Check you're editing the right section

**Music not playing?**
- Check browser volume
- Try different browser
- Verify URL is correct

---

## 📱 File Structure

```
Your Folder/
├── index.html          ← EDIT HERE (photos, text, final message)
├── style.css          ← EDIT HERE (colors, if changing)
├── script.js          ← EDIT HERE (messages only)
└── your-photos.jpg    ← ADD HERE (4 photos)
```

---

## 🚀 One-Click Customization Template

**Replace these in order:**

1. **Music URL** - (script line 1)
2. **4 Photo URLs** - (index.html lines ~190-210)
3. **3 Messages** - (script.js lines ~92-97)
4. **4 Captions** - (index.html lines ~210-214)
5. **4 Moments** - (index.html lines ~136-168)
6. **Quote** - (index.html lines ~177-179)
7. **Stats** - (index.html lines ~253-275)
8. **Final Message** - (index.html lines ~318-321)

**Done!** 🎉

---

## 💝 Pro Tips

✨ Write from the heart - personal touches matter most
🎵 Pick music that has meaning to both of you
📸 Use high-quality photos (1080p+)
🎨 Keep consistent color/aesthetic
💬 Make messages genuine and specific
🎯 Test thoroughly before sharing

---

**Created with ❤️ for your special surprise!**
