# How to Add Your Own Images 📸

## Quick Setup

### Option 1: Use Image URLs (Easiest)
Replace the placeholder URLs in `index.html` with your own image URLs.

**Location in index.html - Screen 5 (Happy Memories Gallery):**

Find lines like:
```html
<div class="photo-placeholder" style="background-image: url('YOUR_IMAGE_URL_HERE');">
```

Replace with your image URL:
```html
<div class="photo-placeholder" style="background-image: url('https://example.com/photo1.jpg');">
```

**Where to get image URLs:**
- Upload photos to Imgur (imgur.com) and get the link
- Use Google Drive: Share photo → Get link → Copy URL
- Use any cloud storage service

---

### Option 2: Use Local Image Files

1. **Save images in the same folder** as `index.html`:
   - `photo1.jpg`
   - `photo2.jpg`
   - `photo3.jpg`
   - `photo4.jpg`

2. **Update the HTML** with local paths:
```html
<div class="photo-placeholder" style="background-image: url('photo1.jpg');">
```

---

## Suggested Photos to Add:

### Screen 5 - Happy Memories (4 photos needed)
1. **"The day everything felt right"** - A special moment together
2. **"Laughter we didn't plan"** - A fun candid photo
3. **"Memories that stayed"** - An intimate moment
4. **"Moments that matter most"** - Your favorite photo together

### Screen 7 - Moments Through the Year (can also add photos)
You can add photos to these sections too!

---

## Image Requirements

- **Format**: JPG, PNG, WebP
- **Size**: At least 400x300px (larger is better)
- **Aspect Ratio**: 4:3 or 16:9 works best
- **Quality**: High quality for best results

---

## Example: Using the Sample Photo

The photo you provided shows someone with a guitar. You can add it like this:

1. Save the image as `guitar.jpg` in the same folder
2. Update the HTML:
```html
<div class="photo-placeholder" style="background-image: url('guitar.jpg');">
```

---

## Advanced: Adding Multiple Sets of Images

You can create different sections with different images:

```html
<!-- Memory 1 -->
<div class="photo-placeholder" style="background-image: url('memory1.jpg'); background-size: cover; background-position: center;">
  <i class="fas fa-image"></i>
</div>

<!-- Memory 2 -->
<div class="photo-placeholder" style="background-image: url('memory2.jpg'); background-size: cover; background-position: center;">
  <i class="fas fa-image"></i>
</div>
```

---

## Styling the Images

The images will automatically:
- ✨ Have a beautiful gradient overlay
- 🎨 Be centered and cover the container
- 🖼️ Animate smoothly when viewed
- 💫 Display with artistic effects

---

## Music

The page auto-plays soft background music. To change it:

1. Find this line in `index.html`:
```html
<audio id="bgm" loop volume="0.3">
  <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg">
</audio>
```

2. Replace the URL with your own audio file URL:
```html
<source src="https://your-music-url-here.mp3" type="audio/mpeg">
```

**Free music sources:**
- Pixabay Music (pixabay.com/music)
- FreePik Music (freepik.com/music)
- YouTube Audio Library (youtube.com/audio-library)

---

## Tips for Best Results 🎁

1. **Use high-quality images** - They'll look much better
2. **Keep consistent style** - Similar lighting/colors
3. **Mix emotions** - Happy, intimate, silly, sweet
4. **Update captions** - Change the text to describe YOUR memories
5. **Test before sharing** - Open in browser to see the result

---

## Need Help?

If images don't show:
- Check the file path is correct
- Make sure image file exists in the folder
- Try using full URLs instead of local paths
- Clear browser cache (Ctrl+Shift+Delete)

Enjoy! 🎉💕✨
