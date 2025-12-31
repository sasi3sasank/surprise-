Place your final photo as `final_photo.jpg` and optional ending music as `ending.mp3` in this folder.

- final_photo.jpg: shown at the end overlay (recommended size ~1200x800)
- ending.mp3: a short cute ending sound or song (optional)
Additional recommended files:

- `user_photo.jpg`: place the photo you attached here with filename `user_photo.jpg`. It will appear in the gallery and final letter.
- `love_song.mp3`: (optional) a soft love/lofi track named `love_song.mp3` will be used as the background music on first interaction. If not present, a remote fallback will play.

Example files to add into this folder:
assets/final_photo.jpg
assets/user_photo.jpg
assets/love_song.mp3
assets/ending.mp3

If you want me to add a safe royalty-free `love_song.mp3` into `assets/` for testing, tell me and I'll add one.
 
 Quick image instructions:
 - Place your attached image as `assets/user_photo.jpg` (I will use it in gallery and final card).
 - Optionally add extra photos as `assets/photo1.jpg`, `assets/photo2.jpg`, etc. The gallery falls back to remote placeholders if local files are missing.

 Notes about automatic behaviors I've added:
 - Background music will try to play `assets/love_song.mp3` on first interaction; if missing, a remote fallback is used.
 - When a polaroid is swiped away, small hearts and gift icons burst from the photo position.
 - Small hearts run across the background continuously and occasional gift icons float up from the bottom.
 
 Added behavior:
 - Clicking the main heart now spawns a small popup that pulses and displays the name "Pandu" and will play a soft love song.
 - The background music will attempt `assets/love_song.mp3` first; if you want a specific song, place it there with that filename. Otherwise I use a royalty-free remote fallback.