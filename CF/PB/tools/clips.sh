set -e
H=D:/AI/task/CF/PB/selb_film_v15.html
FF=node_modules/ffmpeg-static/ffmpeg.exe
for p in 02-discover:22.3 03-five-steps:32.9 04-chat-profile:41.4 07-ai-card:58.0 08-shop-exp-career:62.8 09-share:74.4; do
  n=${p%%:*}; t=${p##*:}
  node clip.mjs $H newassets/film/$n full $t shot
  $FF -v error -y -i newassets/film/$n.png -vf scale=1400:788 -q:v 3 newassets/film/$n.jpg
done
node clip.mjs $H newassets/steps/step1.mp4 chat 36.6 6.5
node clip.mjs $H newassets/steps/step2.mp4 full 38.2 5.1
node clip.mjs $H newassets/steps/step3.mp4 full 43.3 9.8
node clip.mjs $H newassets/steps/step4.mp4 full 64.3 11.1
$FF -v error -y -sseof -0.1 -i newassets/steps/step1.mp4 -frames:v 1 -q:v 3 newassets/steps/step1.jpg
for p in step2:1.5 step3:1.6 step4:1.1; do n=${p%%:*}; o=${p##*:}; $FF -v error -y -ss $o -i newassets/steps/$n.mp4 -frames:v 1 -q:v 3 newassets/steps/$n.jpg; done
ls -la newassets/film newassets/steps
