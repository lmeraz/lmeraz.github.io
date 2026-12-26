# Self-hosted reels

Add `comedy.mp4`, `drama.mp4` or `theater.mp4` here and the homepage plays that
file from this site instead of Vimeo. No code change needed.

Prepare each file for the web first (GitHub rejects files over 100 MB):

    ffmpeg -i original.mov -vf "scale=-2:'min(1080,ih)'" -c:v libx264 -crf 22 \
      -preset slow -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart comedy.mp4

The matching still image is `public/images/reels/<name>.jpg` and `.avif`.
