# 🎵 Music Setup — "Inthandhaam" from Sita Ramam

To add the beautiful "Inthandhaam" song as your background music, follow these steps:

## Option 1: Download from YouTube (Recommended)
1. Go to **https://www.youtube.com/results?search_query=inthandhaam+sita+ramam**
2. Find the official audio/song video
3. Use a downloader (e.g., **yt-dlp** or **youtube-dl**):
   ```
   yt-dlp -f "bestaudio" -x --audio-format mp3 -o "love_song.mp3" <YOUTUBE_URL>
   ```
4. Place the downloaded file as `assets/love_song.mp3`

## Option 2: Use Online Music Platform
- Download from **Spotify**, **Apple Music**, or **JioSaavn** (if available in your region)
- Convert to MP3 format using an audio converter if needed
- Place in `assets/love_song.mp3`

## Option 3: Quick Manual Setup
If you've already downloaded the song:
1. Rename it to `love_song.mp3`
2. Place it in the `assets/` folder
3. The app will automatically use it as the background music

## File Location
```
Hold surprise/
├── assets/
│   ├── love_song.mp3        ← Place the music file here
│   ├── ending.mp3           (optional: short ending chime)
│   └── final_photo.jpg      (optional: final photo)
├── interactive.html
├── style.css
└── script.js
```

## What Happens
- When you open the page and interact with it, the music will start playing automatically
- The music persists while navigating between pages (uses localStorage to resume playback)
- Volume is set to 25% for a soft, romantic background

## Need Help?
If the song doesn't appear after placing it in `assets/love_song.mp3`, the app will automatically fall back to a remote backup music (Pixabay royalty-free romantic loop).

**Enjoy! 🎶❤️**
