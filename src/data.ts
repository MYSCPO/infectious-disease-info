import { CategoryInfo, SiteItem } from './types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'stats',
    name: '실시간 감염병 현황·통계',
    description: '국내외 및 서울시 감염병 실시간 발생 통계와 대시보드',
    colorTheme: {
      bgLight: 'bg-blue-50/60',
      border: 'border-blue-100 hover:border-blue-300',
      text: 'text-blue-700',
      badgeBg: 'bg-blue-100/80',
      badgeText: 'text-blue-800',
      iconBg: 'bg-blue-500',
      iconColor: 'text-blue-500',
      accentColor: 'blue',
      shadowColor: 'hover:shadow-blue-100/50',
    },
  },
  {
    id: 'manual',
    name: '업무 매뉴얼·지침',
    description: '학교 감염병 대응 매뉴얼 및 교육청 핵심 업무 가이드',
    colorTheme: {
      bgLight: 'bg-teal-50/60',
      border: 'border-teal-100 hover:border-teal-300',
      text: 'text-teal-700',
      badgeBg: 'bg-teal-100/80',
      badgeText: 'text-teal-800',
      iconBg: 'bg-teal-500',
      iconColor: 'text-teal-500',
      accentColor: 'teal',
      shadowColor: 'hover:shadow-teal-100/50',
    },
  },
  {
    id: 'info',
    name: '건강정보·교육자료',
    description: '보건 교육을 위한 공식 건강 지식 정보 및 교육자료 포털',
    colorTheme: {
      bgLight: 'bg-amber-50/60',
      border: 'border-amber-100 hover:border-amber-300',
      text: 'text-amber-700',
      badgeBg: 'bg-amber-100/80',
      badgeText: 'text-amber-800',
      iconBg: 'bg-amber-500',
      iconColor: 'text-amber-500',
      accentColor: 'amber',
      shadowColor: 'hover:shadow-amber-100/50',
    },
  },
  {
    id: 'vaccine',
    name: '예방접종·결핵 관리',
    description: '학생 및 교직원의 국가 예방접종 도움 정보와 결핵 예방 수칙',
    colorTheme: {
      bgLight: 'bg-indigo-50/60',
      border: 'border-indigo-100 hover:border-indigo-300',
      text: 'text-indigo-700',
      badgeBg: 'bg-indigo-100/80',
      badgeText: 'text-indigo-800',
      iconBg: 'bg-indigo-500',
      iconColor: 'text-indigo-500',
      accentColor: 'indigo',
      shadowColor: 'hover:shadow-indigo-100/50',
    },
  },
];

export const SITES: SiteItem[] = [
  // 1. 실시간 감염병 현황·통계
  {
    id: 'stats-dportal',
    name: '감염병포털',
    url: 'https://dportal.kdca.go.kr/pot/index.do',
    category: 'stats',
    description: '질병관리청 제공 공식 감염병 정보포털',
  },
  {
    id: 'stats-dashboard',
    name: '감염병통계 대시보드',
    url: 'https://dportal.kdca.go.kr/pot/is/dashboardEDW.do',
    category: 'stats',
    description: '실시간 감염병 발생 통계 및 빅데이터 시각화 자료',
  },
  {
    id: 'stats-seoul-news',
    name: '서울시감염병정보',
    url: 'https://news.seoul.go.kr/welfare/archives/571148',
    category: 'stats',
    description: '서울시 주요 감염병 소식 및 감시 정보 제공',
  },
  {
    id: 'stats-seoul-tableau',
    name: '서울시감염병신고현황',
    url: 'https://public.tableau.com/views/_17427934149180/sheet0?%3Aembed=y&%3AshowVizHome=no&%3Ahost_url=https%3A%2F%2Fpublic.tableau.com%2F&%3Aembed_code_version=3&%3Atabs=no&%3Atoolbar=yes&%3Aanimate_transition=yes&%3Adisplay_static_image=no&%3Adisplay_spinner=no&%3Adisplay_overlay=yes&%3Adisplay_count=yes&%3Alanguage=ko-KR&publish=yes&%3AloadOrderID=0#1',
    category: 'stats',
    description: '태블로(Tableau) 기반 서울시 실시간 감염병 신고·발생 통계',
  },
  {
    id: 'stats-overseas',
    name: '해외감염병정보',
    url: 'http://xn--now-po7lf48dlsm0ya109f.kr/nqs/oidnow/main.do',
    category: 'stats',
    description: '해외 여행 및 국가별 실시간 감염병 유행 정보 수집 사이트',
  },

  // 2. 업무 매뉴얼·지침
  {
    id: 'manual-school',
    name: '교육부 학교 감염병 예방·위기대응 매뉴얼 제3차 개정판',
    url: 'https://buseo.sen.go.kr/buseo/bu17/user/bbs/BD_selectBbs.do?q_bbsSn=1360&q_bbsDocNo=20250404154104720',
    category: 'manual',
    description: '학교 감염병 발생 시 상황별 상세 대응 프로토콜 및 실무 서식 지침',
  },
  {
    id: 'manual-neis',
    name: '4세대 지능형 나이스(NEIS) 사용자 설명서 - 보건',
    url: 'https://www.goe.go.kr/goe/na/ntt/selectNttInfo.do?nttSn=1040355&mi=',
    category: 'manual',
    description: '보건교사 및 실무자를 위한 4세대 지능형 교육행정정보시스템(나이스) 설명서',
  },

  // 3. 예방접종·결핵 관리
  {
    id: 'vaccine-nip',
    name: '예방접종도우미',
    url: 'https://nip.kdca.go.kr/irhp/index.jsp',
    category: 'vaccine',
    description: '어린이 및 성인 예방접종 일정, 접종 내역 조회 및 예방접종증명서 발급',
  },
  {
    id: 'vaccine-tbzero',
    name: '결핵제로',
    url: 'https://tbzero.kdca.go.kr/tbzero/index.jsp',
    category: 'vaccine',
    description: '결핵 예방 수칙, 검진 지원 가이드 및 국가 결핵 관리 지침',
  },

  // 4. 건강정보·교육자료
  {
    id: 'info-kdca',
    name: '질병관리청',
    url: 'https://www.kdca.go.kr/',
    category: 'info',
    description: '대한민국 국가 질병 예방 관리 정책, 보도자료 및 종합 건강 통계',
  },
  {
    id: 'info-health',
    name: '국가건강정보포털',
    url: 'https://health.kdca.go.kr/healthinfo/',
    category: 'info',
    description: '국민 신뢰용 맞춤형 건강 정보, 의학 백과사전 및 질환별 교재 자료 제공',
  },
  {
    id: 'info-seoul-bogun',
    name: '서울특별시교육청 보건안전진흥원',
    url: 'https://bogun.sen.go.kr/',
    category: 'info',
    description: '서울 학교 보건, 급식 및 학생 안전 관리를 위한 각종 지원 공문 안내',
  },
  {
    id: 'info-schoolhealth',
    name: '교육부 학생건강정보센터',
    url: 'https://www.schoolhealth.kr/index.do',
    category: 'info',
    description: '전국 학교 보건 실무자용 학생 건강 정보, 보건 교육자료 및 주간 동향',
  },
];
