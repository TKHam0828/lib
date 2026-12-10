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
      icon: "book",
      sum: "구글 특허로 보는 유튜브 알고리즘과 초보를 망치는 카더라 8가지, 프롬프트 한 장으로 롱폼·쇼츠 1편 만들기까지 담은 책입니다.",
      points: ["프롤로그와 서장: 구글 특허 기반 유튜브 알고리즘 이론", "1장 초보를 망치는 유튜브 카더라 8가지, 2장 구글 특허로 뜯어본 알고리즘", "실습편: 프롬프트 한 장으로 롱폼 1편, 쇼츠 1편 만들기", "꿀정보 5가지와 정식판 미리 보기 7쪽"],
      how: "free" },
    { id: "prompt", key: "프롬프트", title: "실전 프롬프트 10 갱신판 (14쪽)", kind: "무료 전자책 선물",
      icon: "terminal",
      sum: "카이안이 에이전트에게 매일 붙여 넣는 지시문 10개를 모았습니다. 무료 전자책을 신청하면 함께 받습니다.",
      points: ["지시문 10개, 14쪽 PDF", "마지막 쪽에서 책 상세페이지로 연결"],
      how: "free" },
    { id: "column", key: "칼럼", title: "카페 칼럼 모아보기", kind: "칼럼",
      icon: "news",
      sum: "네이버 카페에 올린 칼럼을 한곳에 모은 글입니다. 폰 알림, 토큰 70%, 구글 천기누설 시즌3 같은 주제가 있습니다.",
      points: ["칼럼은 카페 글에서 바로 읽습니다", "글 끝에서 무료 전자책 신청으로 이어집니다"],
      how: "link", url: "column" },
    { id: "chat", key: "단톡방", title: "카이안의 AI 운영 자동화 단톡방", kind: "커뮤니티",
      icon: "chat",
      sum: "카카오톡 오픈채팅방입니다. 공지에 무료 전자책 신청 링크가 있습니다.",
      points: ["공지에서 무료 전자책 신청", "공지에서 책 상세페이지 안내"],
      how: "link", url: "openchat" },
    { id: "book", key: "정식판", title: "스마트 유튜브 AI 운영 자동화 (정식판)", kind: "전자책",
      img: "assets/cover-mockup.webp",
      sum: "11월 9일 디하북스에서 출간한 정식판입니다. 무료 전자책의 1부에 1부 추가 내용, 2부 따라 하기 전체, 소스코드 특전이 더해집니다.",
      points: ["판매 가격은 디하북스 상세페이지에서 확인", "구매자 문의(환불 등)는 상세페이지 안내를 따릅니다"],
      how: "link", url: "book" }
  ]
};
