// 모리아AI 글감 mbr11·mbr12 → 소식 초안 (2026-11-26, Claude가 대화에서 작성)
// 사용: node worker/tools/draft_mbr11_12.cjs  → worker/tools/draft_mbr11_12.sql 생성
//       npx wrangler d1 execute selb-blog-db --remote --file worker/tools/draft_mbr11_12.sql
// 원본 글감 백업: worker/backup/moriahai_ideas_mbr11_mbr12_before_draft_20261126.json
const fs = require('fs'), path = require('path');
const backup = require('../backup/moriahai_ideas_mbr11_mbr12_before_draft_20261126.json')[0].results;
const orig = Object.fromEntries(backup.map(r => [r.id, JSON.parse(r.data)]));

const img = (file, cap) => `<div class="se-component se-image-container __se__float-none"><figure style="width: 100%;"><img src="/assets/img/moriahai/stories/${file}" alt="${cap}" style="width: 100%; height: auto;"><figcaption>${cap}</figcaption></figure></div>`;
const SERVICES = '<a href="https://moriahai.com/services">모리아AI 서비스 라인업</a>';
const CONTACT = '<a href="https://moriahai.com/contact">도입 문의</a>';

const drafts = {
  mbr11: {
    title: '25개 서비스, 7개 영역: 모리아AI 서비스 지도 한 장으로 보기',
    summary: '사진, 서류, 취업 준비, 기업 정보, 대화형 AI, 운영 콘텐츠, 기업 분석. 모리아AI의 25개 서비스를 7개 영역으로 나눠 누가, 언제, 무엇을 위해 쓰는지 한 장에 정리했습니다.',
    tags: ['서비스소개', 'AI솔루션', '모리아AI'],
    thumbnail: 'assets/img/moriahai/stories/2026-gwangju-job-fair-0.jpg',
    check: '영역별 예시 서비스 이름(채팅형 이력서 작성·직무 탐색·기업 브리핑 등)이 홈페이지 상세 페이지의 정식 이름과 같은지 / 보안상 영역별 예시는 한두 개만 적었음',
    body: [
      '<p>박람회 부스에서, 또 기관 담당자와의 첫 통화에서 가장 자주 듣는 질문이 있습니다.</p>',
      '<p>"그래서 모리아AI는 뭘 하는 곳이에요?"</p>',
      '<p>증명사진을 만들어 주는 곳으로 기억하는 분도 있고, 손글씨 이력서를 문서로 바꿔 주는 곳으로 기억하는 분도 있습니다. 둘 다 맞지만 전부는 아닙니다. 모리아AI의 서비스는 <strong>7개 영역, 25종</strong>입니다. 오늘은 그 전체를 지도 한 장으로 펼쳐 보겠습니다.</p>',
      '<h2>한눈에 보는 7개 영역</h2>',
      '<table><thead><tr><th>영역</th><th>서비스 수</th><th>이런 일을 해요</th><th>예를 들면</th></tr></thead><tbody>',
      '<tr><td>사진</td><td>3</td><td>현장에서 빠르게 만들고 바로 쓰는 이미지</td><td>AI 증명사진, AI 프로필 사진</td></tr>',
      '<tr><td>서류</td><td>6</td><td>작성과 정리가 필요한 문서</td><td>채팅형 이력서 작성, 손글씨 문서 정리(OCR)</td></tr>',
      '<tr><td>취업 준비</td><td>4</td><td>지원을 준비하는 과정</td><td>직무 탐색, 모의면접</td></tr>',
      '<tr><td>기업 정보</td><td>3</td><td>기업 정보 탐색과 비교</td><td>기업 브리핑</td></tr>',
      '<tr><td>대화형 AI</td><td>1</td><td>익숙한 채팅으로 묻고 답하기</td><td>상담, 초안 작성, 아이디어 정리</td></tr>',
      '<tr><td>운영 콘텐츠</td><td>6</td><td>운영 결과물을 빠르게 만들기</td><td>커리큘럼, 강사 프로필</td></tr>',
      '<tr><td>기업 분석</td><td>2</td><td>전략 검토에 필요한 분석</td><td>경쟁 비교</td></tr>',
      '</tbody></table>',
      '<p>일곱 영역은 크게 세 갈래로 묶어 보면 이해가 쉽습니다. 구직자가 직접 쓰는 영역, 기관과 기업이 일을 줄이는 영역, 그리고 누구나 쓰는 대화형 AI입니다.</p>',
      '<h2>구직자를 위한 영역: 사진 · 서류 · 취업 준비</h2>',
      '<p>박람회장에서 가장 많이 쓰이는 영역입니다. 면접 부스는 눈앞에 있는데 증명사진은 몇 해 전 것이고 이력서는 집에 있는 분들, 그 빈손을 채우는 일이 이 영역의 몫입니다.</p>',
      '<ul><li><strong>사진</strong> — 평상복 차림으로 찍어도 AI가 배경과 옷을 이력서 규격에 맞게 다듬어 줍니다. 얼굴은 그대로 둡니다.</li>',
      '<li><strong>서류</strong> — 질문에 답하다 보면 이력서가 완성되는 채팅형 작성, 손으로 쓴 이력서를 사진 한 장으로 문서로 바꾸는 정리 기능이 있습니다.</li>',
      '<li><strong>취업 준비</strong> — "무슨 일을 해야 할지 모르겠다"는 분을 위한 직무 탐색부터, 실제로 말해 보는 모의면접까지 이어집니다. 직무 탐색은 QR로 본인 휴대폰에서 바로 시작할 수도 있습니다.</li></ul>',
      img('2026-dongjak-job-fair-1.jpg', '현장에서 바로 만들어 건네는 AI 증명사진 부스'),
      '<h2>기관과 기업을 위한 영역: 기업 정보 · 운영 콘텐츠 · 기업 분석</h2>',
      '<p>이 세 영역은 행사를 여는 쪽, 사업을 운영하는 쪽의 일을 덜어 줍니다.</p>',
      '<ul><li><strong>기업 정보</strong> — 기업 개요와 복지, 채용 포인트를 한눈에 정리해 보여 줍니다. 참여기업이 많은 박람회에서 구직자가 어디부터 가야 할지 고르는 데 도움이 됩니다.</li>',
      '<li><strong>운영 콘텐츠</strong> — 강의 커리큘럼이나 강사 프로필처럼, 교육과 행사 운영에 늘 필요한 결과물을 빠르게 만듭니다.</li>',
      '<li><strong>기업 분석</strong> — 경쟁 비교처럼 전략을 검토할 때 필요한 정리를 돕습니다.</li></ul>',
      '<h2>누구나 쓰는 입구: 대화형 AI</h2>',
      '<p>대화형 AI는 익숙한 채팅 화면에서 질문과 답을 자유롭게 주고받는 서비스입니다. 상담, 초안 작성, 아이디어 정리처럼 정해진 틀이 없는 일에 씁니다. 다른 서비스가 특정한 결과물을 만든다면, 대화형 AI는 "일단 물어보는" 자리입니다.</p>',
      '<h2>누가 어떻게 쓰나</h2>',
      '<table><thead><tr><th>누가</th><th>주로 쓰는 영역</th><th>얻는 것</th></tr></thead><tbody>',
      '<tr><td>구직자</td><td>사진 · 서류 · 취업 준비</td><td>그 자리에서 지원 서류를 갖추고 면접을 연습</td></tr>',
      '<tr><td>행사 주최 측</td><td>사진 · 서류 · 기업 정보</td><td>방문객이 머물고 체험하는 부스, 참여기업 안내</td></tr>',
      '<tr><td>기관 담당자</td><td>운영 콘텐츠 · 대화형 AI · 기업 분석</td><td>교육·사업 운영 결과물을 만드는 시간 단축</td></tr>',
      '</tbody></table>',
      '<h2>전부 쓸 필요는 없습니다</h2>',
      '<p>25종이라는 숫자 때문에 부담을 느끼실 수도 있지만, 지도는 길을 고르기 위해 보는 것입니다.</p>',
      '<blockquote><p>전체를 한 번에 도입할 필요는 없습니다. 운영 목적에 맞는 기능만 골라 시작한 뒤, 규모가 커지면 같은 구조 위에서 단계적으로 넓힐 수 있게 설계합니다.</p></blockquote>',
      '<p>작은 박람회라면 증명사진과 이력서 두 가지로 시작해도 충분합니다. 청년 대상 행사라면 직무 탐색과 모의면접을, 교육 기관이라면 운영 콘텐츠를 먼저 고를 수 있습니다. 어떤 조합이 맞을지는 행사와 기관의 목적에서 출발합니다.</p>',
      '<h2>오늘 해 볼 일 하나</h2>',
      `<p>위 표에서 우리 기관이나 행사에 바로 필요한 영역에 동그라미를 두 개만 쳐 보세요. 그 두 영역이 첫 조합의 출발점입니다. 영역별 서비스는 ${SERVICES}에서 자세히 볼 수 있고, 구성이 고민되면 ${CONTACT}로 상담을 남겨 주세요.</p>`,
    ],
  },
  mbr12: {
    title: '개발자 없이 우리 기관에 AI 붙이기: 골라 쓰는 조합형 솔루션',
    summary: 'AI를 쓰고 싶지만 개발팀이 없는 기관을 위해, 필요한 기능만 골라 조합하고 현장 운영까지 함께하는 모리아AI의 도입 방식을 단계별로 정리했습니다.',
    tags: ['도입방법', '조합형솔루션', '기관담당자'],
    thumbnail: 'assets/img/moriahai/stories/2026-anyang-youth-job-fair-0.jpg',
    check: '[비용·준비 기간] 자리는 영업 담당 확인 후 채우거나 문장을 지워 주세요 / 조합 예시 표는 글감 메모의 예시를 옮긴 것(정해진 상품 구성 아님)',
    body: [
      '<p>"우리도 AI를 써 보고 싶은데, 개발할 사람이 없어요."</p>',
      '<p>일자리센터, 구청, 교육 기관 담당자분들께 자주 듣는 말입니다. 구직자 지원에 AI를 붙이면 좋겠다는 생각은 있지만, 무엇부터 만들어야 할지, 누가 만들고 누가 운영할지에서 멈추게 됩니다.</p>',
      '<p>모리아AI는 이 고민을 <strong>만드는 문제에서 고르는 문제로</strong> 바꿉니다. 이미 현장에서 쓰이는 기능 가운데 기관의 목적에 맞는 것만 골라 조합하고, 현장 운영까지 함께합니다.</p>',
      '<h2>만드는 대신 고릅니다</h2>',
      '<p>모리아AI의 서비스는 사진, 서류, 취업 준비, 기업 정보, 대화형 AI, 운영 콘텐츠, 기업 분석 7개 영역 25종입니다. 기관이 새로 개발할 필요 없이, 이 가운데 필요한 기능을 골라 하나의 구성으로 묶습니다.</p>',
      '<p>정해진 패키지를 파는 방식이 아니어서, 같은 박람회라도 대상과 규모에 따라 구성이 달라집니다.</p>',
      '<h2>도입은 이렇게 진행됩니다</h2>',
      '<ol><li><strong>현장 분석</strong> — 운영 목적, 방문객의 흐름, 공간과 장비 같은 현장 조건을 먼저 정리합니다.</li>',
      '<li><strong>맞춤 설계</strong> — 필요한 기능만 골라 사용자 화면과 운영 구조를 함께 설계합니다.</li>',
      '<li><strong>운영 연결</strong> — 방문객이 쓰는 화면과 관리자가 보는 흐름이 따로 놀지 않도록 하나로 잇습니다.</li>',
      '<li><strong>확장 계획</strong> — 첫 도입 이후 무엇을 더할지까지 단계적으로 설계합니다.</li></ol>',
      '<h2>행사 성격별 조합 예시</h2>',
      '<table><thead><tr><th>행사 성격</th><th>조합 예시</th><th>이런 고민을 풀어요</th></tr></thead><tbody>',
      '<tr><td>소규모 박람회</td><td>AI 증명사진 + 이력서</td><td>사진과 서류가 없어 면접을 망설이는 구직자</td></tr>',
      '<tr><td>청년 박람회</td><td>직무 탐색 + 모의면접</td><td>어떤 일이 맞는지, 면접에서 무슨 말을 할지 막막한 청년</td></tr>',
      '<tr><td>중장년 박람회</td><td>손글씨 이력서 문서 변환 + 증명사진</td><td>종이에는 쓸 수 있지만 컴퓨터 작성이 어려운 분</td></tr>',
      '</tbody></table>',
      '<p>표는 예시일 뿐입니다. 실제 구성은 현장 분석에서 나온 목적에 맞춰 정합니다.</p>',
      img('2026-suwon-job-fair-autumn-2.jpg', '노트북 몇 대로 차린 AI 취업지원 부스'),
      '<h2>운영까지 함께합니다</h2>',
      '<p>개발자가 없는 기관에게 진짜 부담은 만드는 것보다 당일 운영입니다. 그래서 모리아AI는 현장에 필요한 것을 함께 준비합니다.</p>',
      '<ul><li><strong>장비</strong> — 노트북과 사진 인쇄기처럼 부스에 필요한 장비를 갖춰 갑니다.</li>',
      '<li><strong>대기 흐름</strong> — 사람이 몰리는 부스에는 대기 번호 화면을 세워, 줄에 묶이지 않고 다른 부스를 돌다 올 수 있게 합니다.</li>',
      '<li><strong>QR 입구</strong> — 안내판 옆 QR을 찍으면 본인 휴대폰에서 바로 시작할 수 있어, 부스 앞이 붐벼도 입구가 하나 더 생깁니다.</li>',
      '<li><strong>현장 인력</strong> — 처음 써 보는 분 옆에서 사용을 돕고 결과물을 확인합니다.</li></ul>',
      img('2026-paju-job-fair-1.jpg', '증명사진 촬영과 이력서 사진 부스를 나란히 운영한 모습'),
      '<h2>써 보고 넓혀 갑니다</h2>',
      '<p>처음부터 크게 시작할 필요는 없습니다. 한 번 운영해 보면 방문객이 어디에서 오래 머무는지, 무엇을 더 찾는지가 보입니다. 같은 지역에서 다시 열린 박람회에서 부스를 하나에서 둘로 늘리거나, 대상에 맞춰 구성을 바꾼 경우도 있었습니다.</p>',
      '<blockquote><p>운영 목적에 맞는 기능만 골라 시작한 뒤, 규모가 커지면 같은 구조 위에서 단계적으로 넓힐 수 있게 설계합니다.</p></blockquote>',
      '<h2>상담 전에 정리해 두면 좋은 것</h2>',
      '<ul><li>행사나 사업의 주요 대상 (청년, 중장년, 어르신, 전 연령)</li>',
      '<li>예상 방문 인원과 운영 시간</li>',
      '<li>부스 공간, 전원, 인터넷 사용 여부</li>',
      '<li>결과물을 건네는 방식 (현장 인쇄, 파일로 받기)</li>',
      '<li>꼭 해결하고 싶은 현장의 불편 한 가지</li></ul>',
      '<p>[비용·준비 기간 안내 문구 — 영업 담당 확인 후 기입]</p>',
      '<h2>오늘 해 볼 일 하나</h2>',
      `<p>다가오는 행사에서 "이것만 해결되면 좋겠다" 싶은 불편을 한 줄로 적어 보세요. 그 한 줄이 조합의 시작점입니다. 영역별 서비스는 ${SERVICES}에서 확인할 수 있고, 적어 둔 한 줄과 함께 ${CONTACT}를 남겨 주시면 구성을 함께 고민하겠습니다.</p>`,
    ],
  },
};

const now = Date.now(), today = '2026-11-26';
const sq = s => "'" + String(s).replace(/'/g, "''") + "'";
let sql = '';
for (const [id, d] of Object.entries(drafts)) {
  const o = orig[id];
  const body = d.body.join('');
  const chars = body.replace(/<[^>]*>/g, '').replace(/\s/g, '').length;
  const p = Object.assign({}, o, {
    title: d.title, summary: d.summary, tags: d.tags, thumbnail: o.thumbnail || d.thumbnail,
    category: 'news', status: 'draft', body, format: 'html', images: {},
    memo: [`[초안] ${today} Claude 작성 · 본문 약 ${chars}자(공백 제외) · 글감 카테고리 브랜드 → 소식으로 옮김`,
      '⚠ 확인할 점: ' + d.check, '', '── 원래 글감 ──', '제목: ' + o.title, o.memo || ''].join('\n'),
    ideaBackup: { title: o.title, summary: o.summary || '', body: o.body || '', memo: o.memo || '', category: o.category, at: now },
  });
  delete p.id;
  sql += `UPDATE posts SET status='draft', category='news', data=${sq(JSON.stringify(p))}, updated_at=${now} WHERE id=${sq(id)};\n`;
  console.log(id, chars + '자', d.title);
}
fs.writeFileSync(path.join(__dirname, 'draft_mbr11_12.sql'), sql);
