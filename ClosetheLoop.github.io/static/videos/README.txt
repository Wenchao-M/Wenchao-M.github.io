HOW TO ADD YOUR VIDEOS
======================

Drop H.264-encoded .mp4 files into this folder using the exact filenames
below. The page checks each path on load and automatically replaces the
dashed placeholder with a muted, looping player (controls enabled) — no
HTML edits needed.

Expected filenames
------------------
teaser.mp4                    Hero/teaser rollout (16:9 recommended)
tartanground_scene1.mp4       TartanGround loop, all methods side by side
tartanground_scene2.mp4       TartanGround loop, all methods side by side
tartanair_rotation.mp4        TartanAir rotation excursion comparison
tartanair_zoom.mp4            TartanAir zoom excursion comparison
ablation.mp4                  SF -> +AS -> +PR -> +GB progression
game_engine_castle.mp4        Live-engine demo, castle scene
game_engine_primitives.mp4    Live-engine demo, untextured primitives

Encoding tip (web-safe H.264 + fast start):
  ffmpeg -i in.mp4 -c:v libx264 -pix_fmt yuv420p -crf 20 -movflags +faststart out.mp4

Adding more slots
-----------------
In index.html, copy any <div> block that contains a .video-slot inside a
.video-grid, then change its data-video path, label, and caption. Slots
whose file is missing simply keep showing the placeholder, so it is safe
to add slots before the videos exist.
