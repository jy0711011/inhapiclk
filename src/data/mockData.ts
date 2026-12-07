import type { ChatMessage, ReviewItem, SpotItem, StudentProfile } from '../types/inha';

export const IMG_ROASTERY_MICHU = '/src/assets/images/cafe_roastery_michu_1796655602978.jpg';
export const IMG_DONKATSU = '/src/assets/images/donkatsu_honbab_1796655605729.jpg';
export const IMG_MIRIM_THEATER = '/src/assets/images/mirim_retro_theater_1796655604294.jpg';
export const IMG_KALGUKSU = '/src/assets/images/boardgame_kalguksu_1796655604458.jpg';
export const IMG_CAFE_MIRROR = '/src/assets/images/cafe_window_sunset_1796655604755.jpg';
export const IMG_STUDENT_AVATAR = '/src/assets/images/student_avatar_michu_1796655605114.jpg';

export const ONBOARDING_INTERESTS = [
  '#조용한 작업 카페',
  '#가성비 혼밥',
  '#레트로·독립상영관',
  '#공강 산책·야경 스팟',
  '#비 오는 날 실내',
  '#후문 6천원대',
];

export const CAMPUS_AREAS = [
  '인천 미추홀구 · 인하대 후문',
  '인하공전 도서관 앞 · 학생회관',
  '중구 동인천역 · 신포동 일대',
  '인하문화의거리 · 용현동',
];

export const HOME_CATEGORIES = [
  '전체',
  '오늘의 공강 루트',
  '인하대 후문 가성비 맛집',
  '비 오는 날',
  '동인천 레트로 스팟',
  '조용한 작업 카페',
];

export const INITIAL_SPOTS: SpotItem[] = [
  {
    id: 'spot-roastery-michu',
    title: '로스터리 미추 (인하대 후문 3분)',
    shortName: '로스터리 미추',
    area: '인하대 후문',
    categoryBadge: '오늘의 공강 루트',
    badgeTone: 'peach',
    filterCategory: '오늘의 공강 루트',
    priceLabel: '예상 예산 1인 10,400원',
    estimatedBudgetKrw: 10400,
    walkTimeLabel: '후문 도보 4분',
    verifiedSummary: '인하공전 재학생 128명 실방문 인증 · 컴공/디자인과 추천',
    verifiedCount: 89,
    savedCount: 114,
    liveSeatStatus: '실시간 좌석 여유(잔여 5석) · 대기 0분 · 12분 전 재학생 제보',
    remainingSeats: 5,
    heroImage: IMG_ROASTERY_MICHU,
    galleryImages: [
      { url: IMG_ROASTERY_MICHU, caption: '포토존 · 창가 노을 거울샷 (1/4)' },
      { url: IMG_CAFE_MIRROR, caption: '아치형 빈티지 거울 코너 (2/4)' },
      { url: IMG_DONKATSU, caption: '후문 4,900원 혼밥 연계 코스 (3/4)' },
      { url: IMG_KALGUKSU, caption: '비 오는 날 창가 좌석 뷰 (4/4)' },
    ],
    menus: [
      { name: '아메리카노', priceKrw: 3800 },
      { name: '수제 크로플', priceKrw: 5500 },
    ],
    seatSpec: '콘센트 18석 · 1인 혼카 최적',
    tips: '90분 공강 알짜 코스: 4,900원 제육 혼밥 → 2층 조용한 드립카페. 2층 창가석에 콘센트가 2구씩 있어서 노트북 작업하기 딱 좋아요.',
    address: '인천 미추홀구 인하로 67번길 12 2층',
    tags: ['#조용한 작업 카페', '#후문 6천원대', '#혼자 가기 좋음'],
    mapCoords: { x: 68, y: 54 },
    isSaved: true,
    isVisited: true,
  },
  {
    id: 'spot-mirim-theater',
    title: '미림극장 독립상영관 & 신포동 골목 레트로 산책',
    shortName: '동인천 미림극장',
    area: '동인천·신포동',
    categoryBadge: '동인천 레트로 스팟',
    badgeTone: 'lavender',
    filterCategory: '동인천 레트로 스팟',
    priceLabel: '오늘 16:30 회차 잔여 4석 · 1인 8,000원',
    estimatedBudgetKrw: 8000,
    walkTimeLabel: '동인천역 4번 출구 3분',
    verifiedSummary: '오늘 16:30 회차 잔여 4석 · 1인 8,000원 · 학우 64명 저장',
    verifiedCount: 64,
    savedCount: 64,
    liveSeatStatus: '오늘 16:30 회차 잔여 4석 · 학생증 지참 시 할인 · 25분 전 제보',
    remainingSeats: 4,
    heroImage: IMG_MIRIM_THEATER,
    galleryImages: [
      { url: IMG_MIRIM_THEATER, caption: '포토존 · 매표소 네온사인 (1/4)' },
      { url: IMG_CAFE_MIRROR, caption: '근처 개항로 감성 찻집 (2/4)' },
      { url: IMG_ROASTERY_MICHU, caption: '상영 전 대기 카페 (3/4)' },
      { url: IMG_STUDENT_AVATAR, caption: '신포동 골목 산책길 (4/4)' },
    ],
    menus: [
      { name: '조조·독립영화 티켓', priceKrw: 8000 },
      { name: '레트로 매점 콤보', priceKrw: 4500 },
    ],
    seatSpec: '커플/1인 관람 최적 · 레트로 매표소 포토존',
    tips: '공강 2시간 비었을 때 수인분당선/1호선 타고 동인천역 4번 출구로 가면 딱 맞아요. 매표소 앞 네온사인 아래가 찐 포토존입니다.',
    address: '인천 동구 화도진로 31 · 동인천역 4번 출구 도보 3분',
    tags: ['#레트로·독립상영관', '#공강 산책·야경 스팟'],
    mapCoords: { x: 24, y: 42 },
    isSaved: false,
    isVisited: true,
  },
  {
    id: 'spot-boardgame-kalguksu',
    title: '인하문화의거리 보드게임 & 7,500원 따끈한 칼국수',
    shortName: '인하문화의거리 칼국수',
    area: '인하문화의거리',
    categoryBadge: '비 오는 날 실내 코스',
    badgeTone: 'lavender',
    filterCategory: '비 오는 날',
    priceLabel: '예상 예산 1인 7,500원',
    estimatedBudgetKrw: 7500,
    walkTimeLabel: '정문·후문 도보 5분',
    verifiedSummary: '비 오는 날 학우 만족도 97% · 기계/건축과 52명 인증',
    verifiedCount: 52,
    savedCount: 79,
    liveSeatStatus: '실내 자리 넉넉함 · 1인 바 테이블 완비 · 8분 전 재학생 제보',
    remainingSeats: 9,
    heroImage: IMG_KALGUKSU,
    galleryImages: [
      { url: IMG_KALGUKSU, caption: '비 오는 날 창가 칼국수 한 그릇 (1/4)' },
      { url: IMG_DONKATSU, caption: '가성비 한 끼 반상 (2/4)' },
      { url: IMG_CAFE_MIRROR, caption: '식후 보드게임 카페 루트 (3/4)' },
      { url: IMG_ROASTERY_MICHU, caption: '따뜻한 아메리카노 마무리 (4/4)' },
    ],
    menus: [
      { name: '손칼국수 (곱배기 무료)', priceKrw: 7500 },
      { name: '보드게임 1시간 이용권', priceKrw: 3000 },
    ],
    seatSpec: '우산 건조기 구비 · 1인 혼밥 바석 6석',
    tips: '비 오는 날 우산 들고 멀리 가기 싫을 때 문화의거리 아케이드 안쪽으로 바로 들어가면 젖지 않고 식사부터 카페까지 해결돼요.',
    address: '인천 미추홀구 인하로 49번길 8',
    tags: ['#비 오는 날 실내', '#가성비 혼밥', '#후문 6천원대'],
    mapCoords: { x: 54, y: 63 },
    isSaved: true,
    isVisited: false,
  },
  {
    id: 'spot-honbab-donkatsu',
    title: '후문 6,500원 수제 돈까스 & 도서관 앞 벤치 산책',
    shortName: '후문 수제 돈까스집',
    area: '도서관 앞·학생회관',
    categoryBadge: '인하대 후문 가성비 맛집',
    badgeTone: 'peach',
    filterCategory: '인하대 후문 가성비 맛집',
    priceLabel: '예상 예산 1인 6,500원',
    estimatedBudgetKrw: 6500,
    walkTimeLabel: '도서관 앞 도보 4분',
    verifiedSummary: '컴공·산업디자인과 142명 실방문 인증 · 15분 컷 혼밥 성지',
    verifiedCount: 142,
    savedCount: 98,
    liveSeatStatus: '1인 다찌석 4자리 여유 · 회전 빠름 · 5분 전 재학생 제보',
    remainingSeats: 4,
    heroImage: IMG_DONKATSU,
    galleryImages: [
      { url: IMG_DONKATSU, caption: '바삭한 6,500원 등심 돈까스 정식 (1/4)' },
      { url: IMG_ROASTERY_MICHU, caption: '식후 3분 거리 로스터리 미추 (2/4)' },
      { url: IMG_KALGUKSU, caption: '가성비 국수 세트 (3/4)' },
      { url: IMG_CAFE_MIRROR, caption: '도서관 앞 조용한 카페 (4/4)' },
    ],
    menus: [
      { name: '등심 돈까스 정식', priceKrw: 6500 },
      { name: '제육덮밥 혼밥 세트', priceKrw: 4900 },
    ],
    seatSpec: '1인 칸막이 8석 · 밥/양배추 리필 무료',
    tips: '1시간 공강일 때 딱 좋아요. 주문 후 6분 안에 나와서 먹고 학생회관이나 도서관 앞 지나 로스터리 미추까지 가도 시간이 남습니다.',
    address: '인천 미추홀구 용현동 192-14 1층',
    tags: ['#가성비 혼밥', '#후문 6천원대'],
    mapCoords: { x: 76, y: 48 },
    isSaved: true,
    isVisited: true,
  },
];

export const INITIAL_FEED_CARD_SUMMARIES: Record<
  string,
  { headline: string; priceText: string; badgeText: string; isAltLayout?: boolean }
> = {
  'spot-roastery-michu': {
    headline: '90분 공강 알짜 코스: 4,900원 제육 혼밥 → 2층 조용한 드립카페',
    priceText: '예상 예산 1인 10,400원',
    badgeText: '인하공전 재학생 128명 실방문 인증 · 컴공/디자인과 추천',
  },
  'spot-mirim-theater': {
    headline: '미림극장 독립상영관 & 신포동 골목 레트로 산책',
    priceText: '오늘 16:30 회차 잔여 4석 · 1인 8,000원 · 학우 64명 저장',
    badgeText: '동인천역 4번 출구 3분',
    isAltLayout: true,
  },
  'spot-boardgame-kalguksu': {
    headline: '인하문화의거리 보드게임 & 7,500원 따끈한 칼국수',
    priceText: '예상 예산 1인 7,500원',
    badgeText: '비 오는 날 학우 만족도 97% · 기계/건축과 추천',
  },
  'spot-honbab-donkatsu': {
    headline: '후문 6,500원 수제 돈까스 혼밥 → 도서관 앞 산책 루트',
    priceText: '예상 예산 1인 6,500원',
    badgeText: '컴공·산업디자인과 142명 실방문 인증',
  },
};

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'peer',
    text: '안녕하세요! 저도 2교시 끝나고 1시 반부터 공강이라 후문 돈까스 먹고 각자 카공하려고 했어요 :)',
    timestamp: '12:41',
  },
  {
    id: 'msg-2',
    sender: 'peer',
    timestamp: '12:41',
    attachedSpot: {
      id: 'spot-roastery-michu',
      name: '로스터리 미추',
      subtitle: '현재 잔여 5석 · 아메리카노 3,800원',
      image: IMG_ROASTERY_MICHU,
    },
  },
  {
    id: 'msg-3',
    sender: 'me',
    text: '좋아요! 어색하지 않게 밥만 빠르게 먹고 조용히 작업해요',
    timestamp: '12:43',
  },
];

export const INITIAL_PROFILE: StudentProfile = {
  nickname: '미추홀산책러',
  email: '202312045@itc.ac.kr',
  department: '컴퓨터정보공학과',
  studentYear: '24학번',
  level: 3,
  levelTitle: '미추홀 탐험가',
  progressPercent: 78,
  points: 180,
  nextLevelPoints: 200,
  visitIndexPercent: 96,
  checkinCount: 24,
  helpfulCount: 184,
  visitedCount: 18,
  savedCount: 12,
  avatar: IMG_STUDENT_AVATAR,
  stamps: [
    { id: 'st-1', label: '동인천 레트로 마스터', tone: 'lavender', icon: 'ticket' },
    { id: 'st-2', label: '후문 7천원 이하 혼밥러', tone: 'peach', icon: 'utensil' },
    { id: 'st-3', label: '비 오는 날 실내 탐험가', tone: 'lavender', icon: 'umbrella' },
  ],
};

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    spotId: 'spot-honbab-donkatsu',
    spotName: '후문 수제 돈까스집',
    priceKrw: 6500,
    comment: '공강 1시간 만에 든든하게 혼밥 가능',
    image: IMG_DONKATSU,
    verifiedAt: '어제',
  },
  {
    id: 'rev-2',
    spotId: 'spot-roastery-michu',
    spotName: '로스터리 미추',
    priceKrw: 3800,
    comment: '창가 콘센트 자리 넉넉해서 과제하기 좋아요',
    image: IMG_CAFE_MIRROR,
    verifiedAt: '3일 전',
  },
];

export const AUTOCOMPLETE_PLACES = [
  {
    name: '동인천 미림극장',
    address: '인천 동구 화도진로 31 · 동인천역 4번 출구 도보 3분',
    category: '#레트로·독립상영관',
    budget: '7,000~12,000원',
    menu: '조조·독립영화 티켓 8,000원',
    tip: '공강 2시간 비었을 때 지하철 타고 동인천역 4번 출구로 가면 딱 맞아요',
    image: IMG_MIRIM_THEATER,
    photoLabel: '매표소 네온사인',
  },
  {
    name: '로스터리 미추',
    address: '인천 미추홀구 인하로 67번길 12 · 후문 도보 3분',
    category: '#조용한 작업 카페',
    budget: '~7,000원',
    menu: '아메리카노 3,800원',
    tip: '2층 창가석 콘센트가 넉넉해서 노트북 과제하기 정말 좋아요',
    image: IMG_ROASTERY_MICHU,
    photoLabel: '창가 노을 거울샷',
  },
  {
    name: '후문 할매돈까스 & 제육',
    address: '인천 미추홀구 용현동 192-14 · 도서관 앞 도보 4분',
    category: '#가성비 혼밥',
    budget: '~7,000원',
    menu: '등심 돈까스 정식 6,500원',
    tip: '1인 다찌석이 있어서 공강 50분 안에 든든히 혼밥 가능해요',
    image: IMG_DONKATSU,
    photoLabel: '돈까스 1인 반상',
  },
  {
    name: '인하문화의거리 밤마실 산책길',
    address: '인천 미추홀구 인하로 49번길 · 학생회관 도보 5분',
    category: '#공강 야경',
    budget: '~7,000원',
    menu: '따끈한 칼국수 7,500원',
    tip: '저녁 수업 끝나고 친구랑 보드게임하고 야경 보며 걷기 좋아요',
    image: IMG_KALGUKSU,
    photoLabel: '비 오는 날 창가뷰',
  },
];
