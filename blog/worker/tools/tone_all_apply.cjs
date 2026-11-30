// 2026-11-27 전체 글 어투 다듬기 적용 (다나까+해요체 섞기, 느낌표·이모지)
// 사용: node worker/tools/tone_all_apply.cjs <tone폴더>  → worker/tools/tone_all.sql
//  - <tone폴더>/rows.json : 다듬기 전 라이브 행 (백업: worker/backup/all_posts_before_tone_20261127.json)
//  - <tone폴더>/out/<id>.html, <id>.json : 다듬은 본문·요약
// 태그 순서가 원본과 하나라도 다르면 그 글은 건너뛴다. updated_at 조건으로 그 사이 관리자에서 고친 글은 덮어쓰지 않는다.
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
const rows = JSON.parse(fs.readFileSync(path.join(dir, 'rows.json'), 'utf8'))[0].results;
const sk = s => (s.match(/<[^>]+>/g) || []).join('');
const sq = s => "'" + String(s).replace(/'/g, "''") + "'";
const now = Date.now();
let sql = '', ok = 0; const skipped = [];
for (const row of rows) {
  const fh = path.join(dir, 'out', row.id + '.html'), fj = path.join(dir, 'out', row.id + '.json');
  if (!fs.existsSync(fh)) { skipped.push(row.id + '(없음)'); continue; }
  const d = JSON.parse(row.data), body = fs.readFileSync(fh, 'utf8');
  if (sk(body) !== sk(d.body)) { skipped.push(row.id + '(태그 다름)'); continue; }
  if (body === d.body) { skipped.push(row.id + '(변화 없음)'); continue; }
  d.body = body;
  if (fs.existsSync(fj)) { const j = JSON.parse(fs.readFileSync(fj, 'utf8')); if (j.summary && j.summary.trim()) d.summary = j.summary.trim(); }
  d.memo = '[어투] 2026-11-27 다나까+해요체 섞기, 느낌표·이모지 · 고치기 전: worker/backup/all_posts_before_tone_20261127.json\n' + (d.memo || '');
  sql += `UPDATE posts SET data=${sq(JSON.stringify(d))}, updated_at=${now} WHERE id=${sq(row.id)} AND updated_at=${row.updated_at};\n`;
  ok++;
}
fs.writeFileSync(path.join(__dirname, 'tone_all.sql'), sql);
console.log('적용', ok, '편 / 건너뜀', skipped.length, skipped.join(' '));
