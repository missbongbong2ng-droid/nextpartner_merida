set -e
FF=node_modules/ffmpeg-static/ffmpeg.exe
SRC="D:/AI/task/CF/PB"
LOGO="D:/기타문서/콘텐츠/이미지/로고/SelB/SelB_logo_tagline.png"
node render.mjs "$SRC/selb_film_v15.html" film_cc_raw.mp4 1
node render.mjs "$SRC/selb_film_v15.html" film_raw.mp4 0
# 4초 로고 첫 화면: 흰 바탕, 0~1초 나타남, 2.9~3.6초 사라짐
$FF -v error -y -f lavfi -i color=white:s=1920x1080:r=30:d=4 -loop 1 -t 4 -i "$LOGO" \
  -filter_complex "[1]scale=1000:-1,format=rgba,fade=in:st=0:d=1:alpha=1,fade=out:st=2.9:d=0.7:alpha=1[l];[0][l]overlay=(W-w)/2:(H-h)/2:shortest=1,format=yuv420p" \
  -c:v libx264 -crf 16 -r 30 intro.mp4
for v in cc plain; do
  raw=film_raw.mp4; old="$SRC/output/SelB_brand_film_최종_자막없음_1080p.mp4"
  [ $v = cc ] && raw=film_cc_raw.mp4 && old="$SRC/output/SelB_brand_film_최종_자막_1080p.mp4"
  $FF -v error -y -i intro.mp4 -i $raw -i "$old" \
    -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0,tpad=stop_mode=clone:stop_duration=2[v]" \
    -map "[v]" -map 2:a -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -r 30 -c:a copy -shortest -movflags +faststart final_$v.mp4
done
ls -la final_*.mp4
