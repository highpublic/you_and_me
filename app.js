const assetRoot = 'images';

const translations = {
  ko: {
    'nav.rooms': '공간', 'nav.lineup': '라인업', 'nav.menu': '주류', 'nav.visit': '오시는 길', 'common.call': '문의하기',
    'hero.kicker': 'GANGNAM PRIVATE LOUNGE', 'hero.title': '강남에서 완성되는 프라이빗한 밤', 'hero.body': '유앤미는 강남 중심에서 프라이빗 룸, 폭넓은 라인업, 안정적인 안내를 한 번에 제공하는 프리미엄 하이퍼블릭입니다.', 'hero.cta': '예약 문의', 'hero.more': '공간 보기', 'hero.open': '연중무휴 운영', 'hero.rooms': '프라이빗 룸', 'hero.now': '현재 시간',
    'status.choice': '현재 출근자 수', 'status.room': '잔여 룸', 'status.wait': '안내 상태', 'status.ready': '즉시 상담',
    'rooms.kicker': 'ROOM COLLECTION', 'rooms.title': '분위기에 따라 고르는 프라이빗 룸', 'rooms.card1': '메인 VIP 룸', 'rooms.card1Desc': '넓은 테이블과 선명한 조명 구성', 'rooms.card2': '무드 룸', 'rooms.card2Desc': '대화에 집중되는 차분한 공간', 'rooms.card3': '로비 라운지', 'rooms.card3Desc': '입장부터 편안하게 이어지는 대기 공간',
    'lineup.kicker': 'DAILY LINEUP', 'lineup.title': '매일 새롭게 준비되는 라인업', 'lineup.body': '20대 중심의 다양한 스타일을 방문 목적과 취향에 맞춰 편안하게 안내합니다.',
    'menu.kicker': 'BOTTLE GUIDE', 'menu.title': '대표 주류 안내',
    'visit.kicker': 'LOCATION', 'visit.title': '서울 서초구 나루터로 64', 'visit.body': '도착 전 문의 주시면 입구 안내부터 룸 배정까지 빠르게 도와드립니다.',
    'footer.copy': 'YOU & ME Gangnam Highpublic. Private lounge for your night.'
  },
  zh: {
    'nav.rooms': '空间', 'nav.lineup': '阵容', 'nav.menu': '酒水', 'nav.visit': '路线', 'common.call': '咨询预约',
    'hero.kicker': '江南私人高级休闲空间', 'hero.title': '在江南完成的私密夜晚', 'hero.body': 'YOU & ME 位于江南中心，提供私人包厢、多样阵容与稳定贴心的预约 안내服务。', 'hero.cta': '预约咨询', 'hero.more': '查看空间', 'hero.open': '全年无休', 'hero.rooms': '私人包厢', 'hero.now': '当前时间',
    'status.choice': '当前出勤人数', 'status.room': '剩余包厢', 'status.wait': '咨询状态', 'status.ready': '可立即咨询',
    'rooms.kicker': '包厢空间', 'rooms.title': '根据氛围选择私人包厢', 'rooms.card1': '主 VIP 包厢', 'rooms.card1Desc': '宽敞桌面与鲜明灯光', 'rooms.card2': '氛围包厢', 'rooms.card2Desc': '适合安静交流的空间', 'rooms.card3': '大厅休息区', 'rooms.card3Desc': '从入场开始舒适衔接的等候空间',
    'lineup.kicker': '每日阵容', 'lineup.title': '每天更新的多样阵容', 'lineup.body': '以 20 代为中心，根据访问目的和喜好舒适 안내。',
    'menu.kicker': '酒水指南', 'menu.title': '代表酒水 안내',
    'visit.kicker': '位置', 'visit.title': '首尔瑞草区渡口路 64', 'visit.body': '到达前联系即可快速 안내入口与包厢安排。',
    'footer.copy': 'YOU & ME 江南高级私人休闲空间。'
  },
  ja: {
    'nav.rooms': '空間', 'nav.lineup': 'ラインアップ', 'nav.menu': 'お酒', 'nav.visit': 'アクセス', 'common.call': 'お問い合わせ',
    'hero.kicker': '江南プライベートラウンジ', 'hero.title': '江南で完成するプライベートな夜', 'hero.body': 'YOU & ME は江南中心で、プライベートルーム、多彩なラインアップ、安定した案内を提供するプレミアム空間です。', 'hero.cta': '予約相談', 'hero.more': '空間を見る', 'hero.open': '年中無休', 'hero.rooms': '個室ルーム', 'hero.now': '現在時刻',
    'status.choice': '現在の出勤人数', 'status.room': '残りルーム', 'status.wait': '案内状態', 'status.ready': 'すぐ相談可能',
    'rooms.kicker': 'ルームコレクション', 'rooms.title': '雰囲気で選べるプライベートルーム', 'rooms.card1': 'メイン VIP ルーム', 'rooms.card1Desc': '広いテーブルと鮮明な照明', 'rooms.card2': 'ムードルーム', 'rooms.card2Desc': '会話に集中できる落ち着いた空間', 'rooms.card3': 'ロビーラウンジ', 'rooms.card3Desc': '入店から心地よく過ごせる待合空間',
    'lineup.kicker': 'デイリーラインアップ', 'lineup.title': '毎日新しく準備されるラインアップ', 'lineup.body': '20代中心の多様なスタイルを目的と好みに合わせて案内します。',
    'menu.kicker': 'ボトルガイド', 'menu.title': '代表酒類のご案内',
    'visit.kicker': 'ロケーション', 'visit.title': 'ソウル瑞草区ナルウト路64', 'visit.body': '到着前にご連絡いただければ入口からルーム案内までスムーズに対応します。',
    'footer.copy': 'YOU & ME 江南プレミアムプライベートラウンジ。'
  }
};

const lineup = ['루비27.gif','민아23.gif','비니21.gif','서현26.gif','슬빈29.gif','시아24.gif','아윤20.gif','예진쿠쿠23.gif','유아22.gif','유정26.gif','이안24.gif','주민21.gif','지민25.gif','채윤27.gif'];
const bottles = [
  ['윈저 허니', '₩160,000', 'alcohol/윈저허니.png'], ['골든블루 12', '₩300,000', 'alcohol/골12.png'], ['글랜피딕 12', '₩300,000', 'alcohol/글랜피딕12.png'], ['발렌타인 17', '₩410,000', 'alcohol/발렌타인17.png'], ['로얄살루트', '₩520,000', 'alcohol/로얄살루트.png'],
  ['스카치블루 21', '₩410,000', 'alcohol/스카치블루21.png'], ['발베니 14', '₩520,000', 'alcohol/발베니14.png'], ['돔페리뇽', '₩600,000', 'alcohol/돔페리뇽.png'], ['죠니블루', '₩600,000', 'alcohol/죠니블루.png'], ['발렌타인 30', '₩900,000', 'alcohol/발렌타인30.png']
];

function applyLanguage(lang) {
  const dict = translations[lang] || translations.ko;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) node.textContent = dict[key];
  });
  document.querySelectorAll('.lang button').forEach((button) => button.classList.toggle('active', button.dataset.lang === lang));
  localStorage.setItem('youandme001-lang', lang);
}

function renderLineup() {
  const track = document.getElementById('lineupTrack');
  if (!track) return;
  const items = [...lineup, ...lineup].map((file) => `<article class="portrait-card"><img src="${assetRoot}/gif/${file}" alt="${file.replace('.gif', '')}"></article>`).join('');
  track.innerHTML = `<div class="portrait-lane">${items}</div>`;
}

function renderBottles() {
  const board = document.getElementById('bottleBoard');
  if (!board) return;
  board.innerHTML = bottles.map(([name, price, image]) => `<article class="bottle-card"><img src="${assetRoot}/${image}" alt="${name}"><div><b>${name}</b><span>${price}</span></div></article>`).join('');
}

function tickClock() {
  const clock = document.getElementById('clock');
  if (!clock) return;
  const now = new Date();
  clock.textContent = now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
}

function setVisitSnapshot() {
  const seed = Date.now() + Math.floor(Math.random() * 10000);
  const choice = 145 + (seed % 47);
  const rooms = 8 + (seed % 11);
  document.getElementById('choiceCount').textContent = `${choice}명`;
  document.getElementById('roomCount').textContent = `${rooms}`;
}

document.addEventListener('DOMContentLoaded', () => {
  renderLineup();
  renderBottles();
  tickClock();
  setInterval(tickClock, 1000);
  setVisitSnapshot();
  applyLanguage(localStorage.getItem('youandme001-lang') || 'ko');
  document.querySelectorAll('.lang button').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
});




