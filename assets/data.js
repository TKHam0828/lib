/* 카이안 자료실 데이터. 자료를 늘릴 때는 items에 한 칸 추가한다. 있는 자료만 적는다.
   아이콘: icon에 이름만 적는다 = book(책) terminal(명령) news(글) chat(말풍선) form(양식) help(질문) file(문서). 상품 표지는 img:"assets/cover-..." */
window.HOME = {
  // 무료 전자책 신청 폼(기존 퍼널과 같은 폼). 마지막 값은 유입 경로 표시
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeo5TA9eCQERyTnENrumhzH5fmZ85nkgyPXUnxq9lNn6yjQXw/viewform?usp=pp_url&entry.66588747=%EC%9E%90%EB%A3%8C%EC%8B%A4",
  links: {
    openchat: "https://tkham0828.github.io/go/oc/",
    freebookViaChat: "https://tkham0828.github.io/go/ocf/",
    instagram: "https://www.instagram.com/ebook_hampro",
    threads: "https://www.threads.com/@ebook_hampro",
    column: "https://cafe.naver.com/dinohighclass/436303",
    book: "https://dihabooks.com/book/ebook-cayanne?utm_source=homepage&utm_medium=lib&utm_campaign=launch_2611",
    youtube: "https://www.youtube.com/channel/UChYMBuEVQz7DjTjsrcfB3Rw",  // 유돈노(전자책 홍보 채널), 12/10
    brunch: "https://brunch.co.kr/@3b6c03cb7526444"    // 카이안 브런치(브런치_TK), 12/10 사장님 요청
  },
  items: [
    { id: "freebook", key: "무료책", title: "무료 전자책 ver2 (131쪽)", kind: "무료 전자책",
      img: "assets/cover-free.webp",  // 12/17 사장님: 책 이미지로
      sum: "구글 특허로 보는 유튜브 알고리즘과 초보를 망치는 카더라 8가지, 프롬프트 한 장으로 롱폼·쇼츠 1편 만들기까지 담은 책입니다.",
      points: ["프롤로그와 서장: 구글 특허 기반 유튜브 알고리즘 이론", "1장 초보를 망치는 유튜브 카더라 8가지, 2장 구글 특허로 뜯어본 알고리즘", "실습편: 프롬프트 한 장으로 롱폼 1편, 쇼츠 1편 만들기", "꿀정보 5가지와 정식판 미리 보기 7쪽"],
      how: "free" },
    { id: "prompt", key: "프롬프트", title: "실전 프롬프트 10 갱신판 (14쪽)", kind: "무료 전자책 선물",
      icon: "terminal", logo: { src: "assets/ic-ai.webp", full: true },  // 12/17 사장님: AI 이미지 아이콘
      sum: "카이안이 에이전트에게 매일 붙여 넣는 지시문 10개를 모았습니다. 무료 전자책을 신청하면 함께 받습니다.",
      points: ["지시문 10개, 14쪽 PDF", "마지막 쪽에서 책 상세페이지로 연결"],
      how: "free" },
    { id: "column", key: "칼럼", title: "카페 칼럼 모아보기", kind: "칼럼",
      icon: "news", logo: { src: "assets/logo-naver.svg", bg: "#FFFFFF" },  // 12/17 사장님: 네이버 카페 로고
      sum: "네이버 카페에 올린 칼럼을 한곳에 모은 글입니다. 폰 알림, 토큰 70%, 구글 천기누설 시즌3 같은 주제가 있습니다.",
      points: ["칼럼은 카페 글에서 바로 읽습니다", "글 끝에서 무료 전자책 신청으로 이어집니다"],
      how: "link", url: "column" },
    { id: "chat", key: "단톡방", title: "카이안의 AI 운영 자동화 단톡방", kind: "커뮤니티",
      icon: "chat", logo: { src: "assets/logo-kakaotalk.svg", bg: "#FEE500" },  // 12/17 사장님: 카카오톡 아이콘
      sum: "카카오톡 오픈채팅방입니다. 공지는 이 자료실 링크 하나로 모아서 안내합니다. 무료 전자책 신청과 책 안내도 이 자료실에서 이어집니다.",
      points: ["공지의 링크는 이 자료실 하나입니다", "무료 전자책 신청과 책 상세페이지 안내는 자료실에서 확인", "새 책 출시 알림도 단톡방 공지로 전해 드려요"],
      how: "link", url: "openchat" },
    { id: "book", key: "정식판", title: "스마트 유튜브 AI 운영 자동화 (정식판)", kind: "전자책",
      img: "assets/cover-mockup.webp",
      sum: "11월 9일 디하북스에서 출간한 정식판입니다. 무료 전자책의 1부에 1부 추가 내용, 2부 따라 하기 전체, 소스코드 특전이 더해집니다.",
      points: ["판매 가격은 디하북스 상세페이지에서 확인", "구매자 문의(환불 등)는 상세페이지 안내를 따릅니다"],
      how: "link", url: "book" }
  ]
};

/* 12/11 탭 추가: 유돈노 영상·칼럼·책2 출시 예정 */
HOME.book2={title:"스마트 유튜브 - 브랜딩 쇼츠",sub:"수익화 과정 심화 실습 포함",date:"2027년 2월 18일 출시 예정",slogan:"조회수 관계없는 수익화",img:"assets/cover-book2.webp",
 early:"얼리버드 79,000원 (출시일부터 48시간)",later:"얼리버드가 끝나면 가격이 오릅니다. 1,000부 판매까지 99,000원, 이후 199,000원입니다.",
 cta:"출시 알림은 단톡방 공지에서 전해 드려요"};
HOME.videos=[
{
"id": "e",
"title": "AI 기초 시리즈",
"desc": "비서·에이전트·자동화부터 토큰·한도, 규칙과 실수까지 AI 일 시키기의 기초를 차근차근 풀어요.",
"longs": [
{
"v": "HRE06ttLiR8",
"t": "AI 비서, 에이전트, 자동화 — 셋은 뭐가 다를까"
},
{
"v": "AlQvPbYLn3k",
"t": "AI한테 일 시키면 돈이 어디로 새나 — 토큰 지도"
},
{
"v": "ZeRUd401LVI",
"t": "규칙 1,768개를 적었는데, AI는 같은 실수를 197번 또 했습니다"
}
],
"shorts": [
{
"v": "Rg0-Uy3spWg",
"t": "AI한테 시켰는데 왜 저만 손이 더 가죠? (비서·에이전트·자동화)"
},
{
"v": "MldbIRLsX8U",
"t": "앤트로픽이 말하는 '에이전트'의 진짜 정의 (공식 문서)"
},
{
"v": "uyvIw6oshTQ",
"t": "내 일엔 비서·에이전트·자동화 중 뭐가 맞을까? (3문항 진단)"
},
{
"v": "bqh6K9wmDV0",
"t": "같은 일인데 AI 비용이 10배 차이 나는 이유"
},
{
"v": "zd5wOhAmdyw",
"t": "AI 비용, 질문 줄여도 거의 안 줄어드는 이유"
},
{
"v": "v4hMGMf1xRY",
"t": "AI 단순 작업, 비싼 모델에 시키면 돈이 새는 이유"
},
{
"v": "AasxtD8vGcg",
"t": "규칙을 1,768개 적었는데 또 틀렸다"
}
]
},
{
"id": "k",
"title": "유튜브 카더라 시리즈",
"desc": "출처 없는 카더라 대신 구글 공식 자료와 직접 분석한 숫자로 유튜브 알고리즘을 짚어요.",
"longs": [
{
"v": "-LtHwHVfo54",
"t": "유튜브 10시간 편집해도 망하는 진짜 이유"
},
{
"v": "KTdeB4URUK0",
"t": "구글 E-E-A-T, 유튜브가 영상을 믿는 기준"
},
{
"v": "K6ERgw8ZLuM",
"t": "시청 지속 비율 70% 넘겨도 조회수가 안 나오는 이유"
}
],
"shorts": [
{
"v": "pMQNMagNNZs",
"t": "같은 사람이 만든 두 영상, 조회수가 7배 차이 난 이유"
},
{
"v": "Dik7mbPKBR4",
"t": "유튜브 태그 많이 넣으면 노출 오를까? 공식 문서의 답"
},
{
"v": "gHVnKZNpQhc",
"t": "시청 지속 비율 높은데 조회수 바닥인 영상, 왜 그럴까?"
},
{
"v": "0ghSGmes8zI",
"t": "유튜브 알고리즘, 아직도 카더라로? 구글 특허에 답이 있습니다"
},
{
"v": "uwgZidDRDAI",
"t": "2027년 2월부터 유튜브 수익창출 조건 바뀜, 다들 절반만 앎"
}
]
},
{
"id": "a",
"title": "자동화 실습",
"desc": "휴대폰으로 영상 자동화, 클로드 코드, 내 PC로 AI 플레이리스트 만들기 같은 따라 하기 영상이에요.",
"longs": [
{
"v": "Yf31LO1nWx8",
"t": "클로드 코드로 유튜브 쉽게 자동화하는 TOP 3 (무료 스킬 2개 + 프롬프트 한 장)"
},
{
"v": "LMp9hsNmVyo",
"t": "PC 앞에 없어도 휴대폰으로 영상 자동화하는 4단계 (제작 지시→업로드 확인)"
},
{
"v": "OJ3GOd8FjBE",
"t": "수노 구독 전에 보세요 | 내 PC로 AI 플레이리스트 만드는 5단계"
}
],
"shorts": [
{
"v": "bn2WdvIUT7s",
"t": "클로드 코드로 유튜브 쉽게 자동화하는 TOP 3"
},
{
"v": "kHdN6sCvkqk",
"t": "휴대폰으로 AI 영상 만들기, 준비물 2가지와 첫 지시법"
},
{
"v": "9Jr0S-d32VA",
"t": "AI 영상 제작 후 이 3가지는 확인하세요"
},
{
"v": "5xSMLQVLsLs",
"t": "수노 구독하기 전에 이것부터 확인하세요"
},
{
"v": "mh9a_QdCMCs",
"t": "AI 플레이리스트, 시험곡 2곡부터 만드세요"
},
{
"v": "FhVEr0Ru6ec",
"t": "1시간 AI 플레이리스트, 순서·음량 맞추는 법"
}
]
},
{
"id": "o",
"title": "유튜브 시작·성장 노하우 (2024년 이전 영상)",
"desc": "예전에 올린 유튜브 시작·조회수·썸네일 노하우 영상이에요. 지금 쓰는 방식과 다른 부분이 있을 수 있어요.",
"fold": true,
"longs": [
{
"v": "DQ06aG6ZTqM",
"t": "30분 짜리 영상 5초 만에 파악하는 방법"
},
{
"v": "ZYwsQork9T0",
"t": "무료 '영상 소스' 사이트 TOP4 | 모르면 100% 후회합니다"
},
{
"v": "WnZkCO_xxfM",
"t": "저작권 경고를 피하고 싶다면 '이것' 하나만 신경쓰세요"
},
{
"v": "9LAAumzvKnM",
"t": "유튜브 영상 업로드 '이렇게'만 올리세요(업로드 시간에 대한 루머와 진실)"
},
{
"v": "yCbU2LXk52g",
"t": "유튜브 홈화면에 의도적으로 노출하는 방법 l 2025 유튜브 홈화면 알고리즘"
},
{
"v": "zfE6GLG9zI8",
"t": "구독자 대비 조회수 떨어지는 이유(구독자만 모으면 이런 이유로 채널이 망합니다)"
},
{
"v": "g3JFq_3-nF8",
"t": "유튜브 시작할 때 반드시 켜야 하는 '10가지 필수' 세팅"
},
{
"v": "LjrJwng4PoY",
"t": "유튜브 스튜디오 채널 분석 보는 방법(조회수 올리는 방법 4편 l 작은 채널이 꼭 확인할 3가지)"
},
{
"v": "sBSwJOJw6mg",
"t": "시청자 이탈을 막는 3가지 전략(조회수 올리는 방법 3편 l 시청지속시간 늘리기)"
},
{
"v": "ZEViQRvK-ps",
"t": "클릭률 5배 높아지는 썸네일 제작 공식(조회수 올리는 방법 2편 l 썸네일 제작 가이드)"
},
{
"v": "gBABDXk2P0Q",
"t": "조회수 10배 이상 올라가는 제목짓는 법 l 제목 최적길이 SEO 총정리"
},
{
"v": "Tye7UspVq6g",
"t": "두번의 검증으로 공개된 유튜브 성공전략 2가지"
},
{
"v": "WDR94uaqYl4",
"t": "조회수가 낮은 영상 99%에는 없는 3가지"
},
{
"v": "y7LCg8J4B6o",
"t": "1분 만에 유튜브 대본 10개 만드는 사기적인 꿀팁"
},
{
"v": "syRMMpAFXT4",
"t": "99%가 모르는 유튜브 영상 조회수 올리는 3가지 전략"
},
{
"v": "MYpuPwu_Nb8",
"t": "유튜브 알고리즘의 법칙 | 전문가들이 말하는 떡상하는 채널 10가지 공식"
},
{
"v": "ordFuvunL0k",
"t": "조회수 높이려면 이렇게 올려보세요(유튜브 공식 답변有)"
},
{
"v": "ZfCLWCcgPfc",
"t": "노출 알고리즘 받는 콘텐츠 아이디어 69가지"
},
{
"v": "KSiKhaGt0cY",
"t": "구독자 0명도 가능한 2가지 쇼츠 떡상 알고리즘"
},
{
"v": "Paw7nrR_P-o",
"t": "채널 시작시 꼭 해야 하는 9단계 채널세팅 l 빠트리면 검색 결과에 채널 안뜹니다!"
},
{
"v": "vi7v3_-ZNFM",
"t": "콘텐츠없이 유튜브 시작하는 법 外 | 60분 연속재생"
},
{
"v": "A_QioAIuqwY",
"t": "얼굴공개 하지 않고 성공할 수 있는 유튜브 주제 | 초보 추천 주제 TOP5"
},
{
"v": "5SJmUjw9AOs",
"t": "조회수 3배는 늘어나는 작은 채널의 운영전략(유튜브 공식 피셜)"
},
{
"v": "EyWWxOGMmI4",
"t": "콘텐츠없이 유튜브 시작하는 방법 l 구독자 0명~1000명 가이드"
}
],
"shorts": []
}
];
HOME.columns=[
{
"id": "s1",
"title": "시즌 1 · 칼럼니스트 1기",
"desc": "6월~8월 매주 올린 유튜브 알고리즘·수익화 칼럼이에요. 구글 특허와 공식 자료, 직접 돌려 본 숫자가 중심이에요.",
"posts": [
{
"u": "https://cafe.naver.com/dinohighclass/294498",
"t": "[칼럼 1] 유튜브로 월천 번다는 사람들의 3가지 공통점"
},
{
"u": "https://cafe.naver.com/dinohighclass/299014",
"t": "[칼럼 2] 유튜브 쇼츠 50만 개 분석 결과, 시청 지속 비율 70%의 비밀"
},
{
"u": "https://cafe.naver.com/dinohighclass/304822",
"t": "[칼럼 3] 구글 공식 전문가가 폭로하는 유튜브 카더라 8가지"
},
{
"u": "https://cafe.naver.com/dinohighclass/310197",
"t": "[칼럼 4] 유튜브 조회수가 1,000회에서 멈추는 진짜 이유"
},
{
"u": "https://cafe.naver.com/dinohighclass/316395",
"t": "[칼럼 5] 구독자는 늘었는데 조회수 0회? 노출 알고리즘이 무너지는 이유"
},
{
"u": "https://cafe.naver.com/dinohighclass/323154",
"t": "[칼럼 6] 영상 6개, 구독자 없는 채널로 쇼츠 1편에 광고비 88만 원 받은 방법"
},
{
"u": "https://cafe.naver.com/dinohighclass/329976",
"t": "[칼럼 7] 월 1억? 블루오션 찾는 초보가 망하는 이유"
},
{
"u": "https://cafe.naver.com/dinohighclass/332470",
"t": "[칼럼 7-2] 떡상 채널의 숨은 태그와 업로드 시간 확인하는 방법"
},
{
"u": "https://cafe.naver.com/dinohighclass/337547",
"t": "[칼럼 8] 쇼츠 170만 뷰를 터뜨리는 구글 특허의 비밀"
},
{
"u": "https://cafe.naver.com/dinohighclass/340440",
"t": "[칼럼 8-2] 구글 로직(E-E-A-T)으로 1황 채널 기획 분석하는 법"
},
{
"u": "https://cafe.naver.com/dinohighclass/345181",
"t": "[칼럼 9] 1만 명 채널을 샀다가 계정이 날아가는 이유"
},
{
"u": "https://cafe.naver.com/dinohighclass/347757",
"t": "[칼럼 9-2] 유튜브 채널, 플랫폼 없이 안전하게 거래하는 방법"
},
{
"u": "https://cafe.naver.com/dinohighclass/352048",
"t": "[칼럼 10] 한 달 247개 쇼츠 A/B 테스트로 찾은 10% 법칙"
},
{
"u": "https://cafe.naver.com/dinohighclass/354337",
"t": "[칼럼 10-2] 10시간 무음구간 편집을 10초로 줄이는 무료 컷백"
},
{
"u": "https://cafe.naver.com/dinohighclass/358633",
"t": "[칼럼 11] 죽은 유튜브 채널을 되살리는 방법"
},
{
"u": "https://cafe.naver.com/dinohighclass/360839",
"t": "[칼럼 11-2] 유튜브 수익창출 정책 변경, 기준 2배 상향 긴급 뉴스"
},
{
"u": "https://cafe.naver.com/dinohighclass/364975",
"t": "[칼럼 12] 유튜브 3년의 실패를 고백합니다, 조회수 널뛰기 리스크를 줄이는 전략"
},
{
"u": "https://cafe.naver.com/dinohighclass/366935",
"t": "[칼럼 12-2] 일본 채널 초반 노출, 무료 VPN으로 알고리즘 길들이는 법"
}
]
},
{
"id": "s2",
"title": "시즌 2 · 자동화 칼럼",
"desc": "9월~11월 올린 유튜브 기획·제작·업로드 자동화 칼럼이에요. 따라 하는 방법과 무료로 만드는 법을 담았어요.",
"posts": [
{
"u": "https://cafe.naver.com/dinohighclass/388254",
"t": "[칼럼 1] 팬튜브, 영드짜, 정치, 3D건축 모두 자동화, 유튜브 딸깍 그대로 따라 하세요"
},
{
"u": "https://cafe.naver.com/dinohighclass/396783",
"t": "[칼럼 2] 영상 자동제작 1개 400원? 직접 할래, 시킬래? AI에게 물어봤더니"
},
{
"u": "https://cafe.naver.com/dinohighclass/413309",
"t": "[칼럼 4] 디하클에 핵을 풀겠습니다, 링크도 없이 해줘 끝, 영상 100% 자동화 소스코드"
},
{
"u": "https://cafe.naver.com/dinohighclass/432860",
"t": "[외전] Suno 없이 공짜로 플레이리스트 영상 만드는 방법"
},
{
"u": "https://cafe.naver.com/dinohighclass/436786",
"t": "[외전] 구독 없이 내 PC로 영상 소스 직접 만드는 법"
},
{
"u": "https://cafe.naver.com/dinohighclass/455521",
"t": "[무료 TTS] 감정 표현도 되는 TTS, 한 푼도 필요 없이 공개합니다"
},
{
"u": "https://cafe.naver.com/dinohighclass/486664",
"t": "[칼럼 6] PC 앞에 없어도 됩니다, 폰 알림으로 확인하는 자동화"
},
{
"u": "https://cafe.naver.com/dinohighclass/491192",
"t": "[칼럼 7] 하루 만에 최고 요금제 토큰 70%, 자동화 완성 뒤의 여유"
}
]
},
{
"id": "s3",
"title": "시즌 3 · 유튜브 천기누설",
"desc": "11월 25일부터 매주 올리는 시즌이에요. 유튜브 공식 발표 자료만으로 2027년 달라지는 수익 구조를 정리해요.",
"posts": [
{
"u": "https://cafe.naver.com/dinohighclass/505386",
"t": "[유튜브 천기누설 S3-1] 수창기준 2배의 비밀, 2027년 유튜브에 더 많은 돈이 쏟아집니다"
},
{
"u": "https://cafe.naver.com/dinohighclass/525111",
"t": "[유튜브 천기누설 S3-3] 2027년 새로운 수익판 공개, 유튜브가 20개국에 깔아줍니다"
},
{
"u": "https://cafe.naver.com/dinohighclass/523833",
"t": "[외전] 이디스 프로젝트 자동화, 영상으로 실체 확인하기"
}
]
}
];
HOME.columnIndex="https://cafe.naver.com/dinohighclass/436303";


/* AI 소식(12/11 신설): 비어 있으면 「곧 시작합니다」 안내만 보인다. 항목 형식:
   { id, date:"2026-12-09", cat:"코딩", key:"검색어", title, sum(우리 말 한 줄), action(그래서 뭘 하면 되나), next(관련 책·영상 한 줄, 선택),
     status:"공식 확인", src:[{n:"출처 이름", u:"https://..."}] } 이미지는 쓰지 않는다. 7일 이내 날짜는 NEW 표시. */
HOME.news=[];
