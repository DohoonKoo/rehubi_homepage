/* ReHuBi 홈페이지 콘텐츠. 이 파일만 고치면 모든 페이지에 반영됩니다.
   - 새 논문: SITE.pubs.intl(국제) 또는 SITE.pubs.domestic(국내) 맨 위에 한 줄 추가
   - 새 소식: SITE.news 맨 위에 추가 (date는 'YYYY-MM' 또는 'YYYY')
   - href: '#' 와 todo: '...' 가 있는 항목은 실제 주소를 받아 바꿔야 하는 자리입니다. */
window.SITE = {
  lab: {
    short: "ReHuBi",
    name: "Rehabilitation and Human Biomechanics Lab",
    nameKo: "재활·인간생체역학 연구실",
    tagline: "움직임을 이해하고, 회복을 설계합니다.",
    taglineEn: "Understanding human movement, engineering recovery.",
    intro: "ReHuBi는 생체역학(biomechanics)과 운동제어(motor control)를 바탕으로 신경계 장애인과 노인의 움직임을 정량적으로 분석하고, 재활기기와 AI 평가 기술로 기능 회복을 돕는 연구실입니다.",
    dept: "전주대학교 의과학대학 운동처방학과",
    deptEn: "Department of Exercise Prescription, Jeonju University",
    address: "전북특별자치도 전주시 천잠로 303, 전주대학교 천잠관 107호",
    email: "dohoonkoo@jj.ac.kr",
    phone: "063-220-2221",
    maps: [
      { label: "네이버 지도", url: "https://map.naver.com/p/search/%EC%A0%84%EC%A3%BC%EB%8C%80%ED%95%99%EA%B5%90%20%EC%B2%9C%EC%9E%A0%EA%B4%80" },
      { label: "카카오맵", url: "https://map.kakao.com/?q=%EC%A0%84%EC%A3%BC%EB%8C%80%ED%95%99%EA%B5%90%20%EC%B2%9C%EC%9E%A0%EA%B4%80" },
      { label: "Google 지도", url: "https://www.google.com/maps/search/?api=1&query=%EC%A0%84%EC%A3%BC%EB%8C%80%ED%95%99%EA%B5%90+%EC%B2%9C%EC%9E%A0%EA%B4%80" }
    ]
  },

  pi: {
    name: "구도훈", nameEn: "Dohoon Koo, Ph.D.",
    title: "전주대학교 의과학대학 운동처방학과 교수",
    photo: "assets/img/pi.jpg",
    keywords: ["의료기기·운동기기 개발", "근신경계 장애인 재활", "운동제어·운동학습", "움직임 진단 AI", "재활체육"],
    bio: "서울대학교 체육교육과에서 박사학위를 받았고, 보건복지부 국립재활원 임상재활연구과에서 8년간 재활로봇과 장애인 재활체육 임상연구를 수행했습니다. 2020년부터 전주대학교 운동처방학과에서 생체역학 기반 재활 연구와 교육을 맡고 있으며, 연구 성과를 제품으로 잇기 위해 ㈜바디노드를 창업했습니다.",
    positions: [
      ["2026.11 – 현재", "전주대학교 교육혁신본부장"],
      ["2025.03 – 현재", "전주대학교 교수학습센터장 · 휘트니스센터장"],
      ["2024.08 – 현재", "㈜바디노드 대표"],
      ["2021.01 – 현재", "한국운동역학회 상임이사"],
      ["2020.09 – 현재", "전주대학교 의과학대학 운동처방학과 교수"],
      ["2018.11 – 2020.09", "대한스키지도자연맹 학술위원"],
      ["2012.03 – 2020.08", "보건복지부 국립재활원 임상재활연구과 연구원"]
    ],
    education: [
      ["2019", "Ph.D.", "서울대학교 사범대학 체육교육과", "뇌졸중 환자의 신체기능 회복에 따른 체간 기능 및 근육 모드 변화"],
      ["2012", "M.S.", "서울대학교 사범대학 체육교육과", "다운증후군 청소년의 드롭 랜딩 시 하지 근육 강성과 근력 발현 특성"],
      ["2010", "B.S.", "한림대학교 자연과학대학 체육학과", ""]
    ]
  },

  research: [
    { id: "device", no: "01", title: "재활기기 개발 연구", en: "Rehabilitation Device Development", img: "assets/img/area-1.jpg",
      summary: "뇌졸중·척수손상 등 신경계 장애인의 보행과 체간 기능 회복을 돕는 재활로봇과 운동기기를 개발하고, 사용성 평가와 임상연구로 효과를 검증합니다. 사람과 기기가 서로 반응하며 움직임을 학습하는 상호작용 원리(Human-Robot Synergy)를 설계에 반영합니다.",
      keywords: ["보행재활로봇", "체간재활로봇", "발목훈련기", "사용성 평가"] },
    { id: "muscle", no: "02", title: "근육 조절 메커니즘 규명", en: "Neuromuscular Control Mechanisms", img: "assets/img/area-2.jpg",
      summary: "근전도(EMG), 지면반력, 3차원 동작분석을 결합해 자세와 움직임을 만드는 근육 협응 구조인 근육 모드(muscle mode)와 시너지(synergy)를 분석합니다. 뇌졸중 환자의 기능 회복 단계에 따라 체간 근육의 조절 방식이 어떻게 바뀌는지 규명합니다.",
      keywords: ["근전도(EMG)", "근육 모드", "주성분분석(PCA)", "체간 제어"] },
    { id: "control", no: "03", title: "장애인의 제어적 특성 규명", en: "Motor Control in People with Disabilities", img: "assets/img/area-3.jpg",
      summary: "힘 섭동(force perturbation)과 보행 속도 변화 같은 과제로 장애인의 중추신경계(CNS)가 움직임을 조절하는 방식과 한계를 규명합니다. 그 결과를 개인 맞춤형 재활운동과 재활체육 프로그램 설계의 근거로 활용합니다.",
      keywords: ["운동제어", "운동학습", "힘 섭동", "보행 협응", "재활체육"] },
    { id: "ai", no: "04", title: "신체기능 평가 AI 시스템 개발", en: "AI-based Physical Function Assessment", img: "assets/img/area-4.jpg",
      summary: "LiDAR 센서와 카메라로 움직임을 측정하고 AI로 분석해, 노인과 장애인의 신체기능을 실험실 밖에서도 정량적으로 평가하는 시스템을 개발합니다.",
      keywords: ["LiDAR", "마커리스 동작분석", "움직임 진단 AI", "디지털 헬스"] }
  ],

  highlights: [
    { img: "assets/img/hl-stroke.jpg", title: "뇌졸중 회복 단계에 따른 체간 근육 조절의 변화",
      cite: "구도훈 (2019). 뇌졸중 환자의 신체기능 회복에 따른 체간 기능 및 근육 모드 변화. 서울대학교 박사학위논문." },
    { img: "assets/img/hl-volley.jpg", title: "배구 스파이크의 경기력과 손상 예방을 위한 생체역학 분석",
      cite: "Kim, S., Koo, D., & Moon, J. (2025). Scientific Reports. CC BY 4.0", doi: "10.1038/s41598-025-31538-5" },
    { img: "assets/img/hl-acl.jpg", title: "질주 속도에 따른 사이드스텝 커팅 시 전방십자인대(ACL) 부하",
      cite: "Moon, J., Koo, D., Kim, S., & Panday, S. B. (2023). Frontiers in Bioengineering and Biotechnology. CC BY 4.0", doi: "10.3389/fbioe.2023.1033590" },
    { img: "assets/img/hl-sledge.jpg", title: "장애인 아이스슬레지하키 선수를 위한 맞춤형 버킷 개발",
      cite: "구도훈, 권효순, 장경배, 은선덕 (2026). 체육과학연구, 37(1).", doi: "10.24985/kjss.2026.37.1.84" },
    { img: "assets/img/hl-down.jpg", title: "다운증후군 아동의 드롭 랜딩 시 근력과 관절 강성",
      cite: "Koo, D., Pathak, P., Moon, J., & Panday, S. B. (2022). Technology and Health Care, 30(S1).", doi: "10.3233/THC-THC228035" }
  ],

  // status: 'current' | 'done'. 2020년 이전 과제는 국립재활원 재직 중 참여한 과제입니다.
  projects: [
    { period: "2026 – 2029", status: "current", title: "힘 섭동 기반 협응 재구성을 통한 뇌졸중 장애인의 움직임 패턴 변화 원리 규명 연구", funder: "한국연구재단 (신진연구)" },
    { period: "2026", status: "current", title: "뇌졸중 편마비 보행장애 경근활성도 예측 시스템 임상적용 표준작업 지침서 개발 학술연구용역", funder: "한국한의학연구원" },
    { period: "2025", status: "done", title: "한방 AI 진단 기반 족부 경혈점 검출과 신경 자극 기술이 접목된 헬스케어 양말 제작 시스템 개발 (초기창업패키지 딥테크)", funder: "중소벤처기업부" },
    { period: "2024", status: "done", title: "신체 기능 향상을 위한 감각 자극 양말 시제품 개발 (예비창업패키지)", funder: "중소벤처기업부" },
    { period: "2022 – 2023", status: "done", title: "스포츠 메타버스 활성화를 위한 스포츠 아카이브 범용화 콘텐츠 제작 용역", funder: "문화체육관광부" },
    { period: "2021 – 2024", status: "done", title: "노인 및 장애인을 위한 신체 기능 평가 AI 시스템 개발", funder: "한국연구재단" },
    { period: "2020 – 2021", status: "done", title: "다운증후군 청소년의 관절 강성과 근력 발현 특성 연구", funder: "전주대학교" },
    { period: "2017 – 2020", status: "done", title: "신경계 장애인 체간재활 연구 (체간재활로봇 콘셉트 개발부터 임상연구까지 4개년)", funder: "보건복지부 국립재활원 재활로봇중개연구사업" },
    { period: "2016 – 2020", status: "done", title: "뇌졸중 편마비 장애인을 위한 발목훈련로봇 및 능동형 발목보조기 개발 연구 (5개년)", funder: "보건복지부 국립재활원 재활로봇중개연구사업" },
    { period: "2015 – 2019", status: "done", title: "재활운동 및 체육 연구: 뇌졸중·경수손상 장애인 재활체육 프로그램과 장애유형별 지도지침 개발", funder: "보건복지부 국립재활원" },
    { period: "2017", status: "done", title: "척수손상환자에서 복합상지로봇치료의 효과검증 및 적응증 확대", funder: "보건복지부 국립재활원 재활로봇중개연구사업" },
    { period: "2016", status: "done", title: "뇌졸중 장애인의 보행훈련을 위한 파워 어시스트 방식의 보급형 보행재활로봇 콘셉트 개발", funder: "보건복지부 국립재활원 재활로봇중개연구사업" },
    { period: "2016", status: "done", title: "뇌병변 환자에서의 재활로봇의 임상적 효과에 관한 연구", funder: "보건복지부 국립재활원 재활로봇중개연구사업" },
    { period: "2016", status: "done", title: "척수손상환자 대상의 재활로봇치료 효과검증 및 적응증 확대", funder: "보건복지부 국립재활원 재활로봇중개연구사업" },
    { period: "2015", status: "done", title: "보급형 보행운동기기 및 로보틱 가젯", funder: "보건복지부 국립재활원 재활로봇중개연구사업" },
    { period: "2014 – 2016", status: "done", title: "동계 트랙 스포츠용 웨어러블 실시간 코칭 시스템 개발", funder: "문화체육관광부" },
    { period: "2014 – 2016", status: "done", title: "동계스포츠 과학화 기반조성 융합 연구", funder: "미래창조과학부" },
    { period: "2014 – 2015", status: "done", title: "지면조건에 따른 보행 패턴 분류", funder: "프로스펙스" },
    { period: "2014", status: "done", title: "지체장애인의 재난 초기 대응 비상대피 보조기구 개발", funder: "보건복지부 국립재활원" },
    { period: "2012 – 2014", status: "done", title: "스키 체험을 위한 가상현실 기반의 스키 시뮬레이터 개발 (위탁)", funder: "중소기업청" },
    { period: "2012 – 2013", status: "done", title: "장애인 맞춤형 장비 개발: 아이스슬레지하키 맞춤형 슬레지, 장애인 스키 맞춤형 버킷", funder: "보건복지부 국립재활원" },
    { period: "2011 – 2012", status: "done", title: "Extreme performance를 발현하는 테니스용 String 국산화 기술개발 (위탁)", funder: "문화체육관광부" }
  ],

  // 학생 정보는 이름·과정만 공개합니다. 사진·이메일은 본인 동의 후 photo/email 필드로 추가하세요.
  members: [
    { group: "박사과정", en: "Ph.D. Students", people: [{ name: "노상근" }] },
    { group: "석사과정", en: "M.S. Students", people: [{ name: "오인석" }, { name: "이수희" }] },
    { group: "학부연구생", en: "Undergraduate Researchers", people: [{ name: "오우진" }] },
    { group: "졸업생", en: "Alumni", people: [{ name: "박병휘" }, { name: "강태원" }] }
  ],

  news: [
    { date: "2026-11", tag: "소식", title: "구도훈 교수, 전주대학교 교육혁신본부장 임명", body: "" },
    // 언론 보도: 제목은 매체명과 중립적 설명으로 적었습니다(기사 원제목의 성능 수치는 광고 표현 검토 대상).
    { date: "2026-10", tag: "언론", title: "전자신문: 발 온도와 기능성 양말 연구 소개", body: "발 온도 변화와 감각 자극 양말에 관한 연구 내용이 소개되었습니다.", url: "https://www.etnews.com/20261001000185" },
    { date: "2026-08", tag: "언론", title: "데일리안 인터뷰: 스포츠과학으로 설계한 듀얼 그립 양말", body: "구도훈 대표 인터뷰로 MOTIVIA 듀얼 그립 양말의 설계 배경이 소개되었습니다.", url: "https://www.dailian.co.kr/news/view/1680392/%E2%80%9C01%EC%B4%88-%EB%8D%94-%EC%A4%84%EC%9D%B8%EB%8B%A4%E2%80%9D-%EC%8A%A4%ED%8F%AC%EC%B8%A0-%EA%B3%BC%ED%95%99-%ED%92%80-2026" },
    { date: "2026-08", tag: "언론", title: "머니투데이: MOTIVIA 듀얼 그립 퍼포먼스 양말 출시", body: "케냐 마라톤 선수 후원과 함께 듀얼 그립 양말 출시 소식이 보도되었습니다.", url: "https://www.mt.co.kr/industry/2026/08/25/2026082513232634086" },
    { date: "2026-08", tag: "언론", title: "스포츠서울: 듀얼 그립 양말 러닝 실험 소개", body: "듀얼 그립 양말을 신고 달린 실험 결과가 소개되었습니다.", url: "https://www.sportsseoul.com/news/read/1630173" },
    { date: "2026-07", tag: "특허", title: "'발바닥 감각 자극 양말' 특허 등록 (제10-2991222호)", body: "발바닥 감각 자극 패턴을 적용한 양말 구조에 대한 특허가 등록되었습니다." },
    { date: "2026", tag: "연구과제", title: "한국연구재단 신진연구 과제 수행", body: "힘 섭동 기반 협응 재구성을 통한 뇌졸중 장애인의 움직임 패턴 변화 원리를 규명합니다 (2026–2029)." },
    { date: "2026", tag: "연구과제", title: "한국한의학연구원 학술연구용역 수행", body: "뇌졸중 편마비 보행장애 경근활성도 예측 시스템의 임상적용 표준작업 지침서를 개발합니다." },
    { date: "2026", tag: "논문", title: "체육과학연구 게재: 장애인 아이스슬레지하키 맞춤형 버킷 연구", body: "맞춤형 버킷이 선수의 주행 능력에 미치는 운동학적 효과를 분석했습니다.", url: "https://doi.org/10.24985/kjss.2026.37.1.84" },
    { date: "2026", tag: "논문", title: "European Review of Aging and Physical Activity 게재", body: "라켓 스포츠가 노인의 신체·인지 기능에 미치는 효과를 네트워크 메타분석으로 비교했습니다.", url: "https://doi.org/10.1186/s11556-026-00440-y" },
    { date: "2025", tag: "논문", title: "Scientific Reports 게재: 배구 스파이크 훈련 프로그램의 생체역학적 효과", body: "4주 훈련 프로그램이 스파이크 경기력과 손상 예방 지표에 미치는 영향을 분석했습니다.", url: "https://doi.org/10.1038/s41598-025-31538-5" },
    { date: "2025-03", tag: "소식", title: "구도훈 교수, 교수학습센터장·휘트니스센터장 임명", body: "" },
    { date: "2024-08", tag: "창업", title: "㈜바디노드 설립", body: "연구실의 생체역학 연구를 바탕으로 감각 자극 웨어러블 기업을 창업했습니다." }
  ],

  pubs: {
    // role: 'first'(제1저자) | 'corr'(교신저자). 확인된 것만 표시합니다.
    intl: [
      { year: 2026, authors: "He, Z., Li, X., Kim, G., Xing, K., Um, J., Lee, J. S., Koo, D., & Panday, S. B.", title: "Comparative effects of racket sports on physical and cognitive function in older adults: a systematic review and network meta-analysis", venue: "European Review of Aging and Physical Activity", doi: "10.1186/s11556-026-00440-y" },
      { year: 2025, authors: "Xing, K., Duan, R., Fang, Z., Sun, X., Koo, D., & Panday, S. B.", title: "Does frequency of the mechanical vibration matter? Evaluating the impact of whole-body vibration training on older adults' strength, balance, and gait performance: a systematic review and network meta-analysis", venue: "Archives of Physical Medicine and Rehabilitation", doi: "10.1016/j.apmr.2025.07.015" },
      { year: 2025, authors: "Kim, S., Koo, D., & Moon, J.", title: "Biomechanical improvements in performance and injury prevention in volleyball spikes: effects of a 4-week training program", venue: "Scientific Reports", doi: "10.1038/s41598-025-31538-5", role: "corr" },
      { year: 2025, authors: "Choi, C. S., Cho, I. Y., Hong, Y., & Koo, D.", title: "Stress factors among South Korean youth soccer players: an analysis of club and pro youth teams", venue: "International Journal of Disabilities Sports and Health Sciences", detail: "8(1), 99–106", doi: "10.33438/ijdshs.1558250" },
      { year: 2023, authors: "Sohn, J., & Koo, D.", title: "Effects of load increase on lower extremity kinetic and kinematic variables in the back-squat exercise", venue: "Technology and Health Care", detail: "31(S1), 247–258", doi: "10.3233/THC-236021", role: "corr" },
      { year: 2023, authors: "Moon, J., Koo, D., Kim, S., & Panday, S. B.", title: "Effect of sprinting velocity on anterior cruciate ligament and knee load during sidestep cutting", venue: "Frontiers in Bioengineering and Biotechnology", detail: "11", doi: "10.3389/fbioe.2023.1033590" },
      { year: 2022, authors: "Panday, S. B., Pathak, P., Moon, J., & Koo, D.", title: "Complexity of running and its relationship with joint kinematics during a prolonged run", venue: "International Journal of Environmental Research and Public Health", detail: "19(15), 9656", doi: "10.3390/ijerph19159656", role: "corr" },
      { year: 2022, authors: "Koo, D., Pathak, P., Moon, J., & Panday, S. B.", title: "Analysis of the relationship between muscular strength and joint stiffness in children with Down syndrome during drop landing", venue: "Technology and Health Care", detail: "30(S1), 383–390", doi: "10.3233/THC-THC228035", role: "first" },
      { year: 2021, authors: "Moon, J., Lee, J., Kim, K., Koo, D., Lee, J., Pathak, P., … & Panday, S. B.", title: "Effect of muscle-specific fatigue on the risk of anterior cruciate ligament injury in females", venue: "Applied Sciences", detail: "11(11), 4969", doi: "10.3390/app11114969" },
      { year: 2017, authors: "Yang, J., Koo, D., & Shin, I.", title: "Push-off mechanics in actual speed skating and slide board training: a pilot study for designing skating simulator", venue: "Indian Journal of Science and Technology", detail: "10(3)", doi: "10.17485/ijst/2017/v10i3/105778" },
      { year: 2016, authors: "Koo, D., Panday, S. B., Xu, D. Y., Lee, C. Y., & Kim, H. Y.", title: "Logistic regression of wins and losses in Asia League ice hockey in the 2014–2015 season", venue: "International Journal of Performance Analysis in Sport", detail: "16(3), 871–880", doi: "10.1080/24748668.2016.11868935", role: "first" },
      { year: 2016, authors: "Kang, M. S., Yang, J., Lee, J. H., Panday, S. B., Kim, K., Moon, J., & Koo, D.", title: "Effect of surface properties on gait characteristics", venue: "Indian Journal of Science and Technology", detail: "9(46)", doi: "10.17485/ijst/2016/v9i46/97438" },
      { year: 2015, authors: "Moon, J., Koo, D., Kim, K., Shin, I., Kim, H., & Kim, J.", title: "Effect of ski simulator training on kinematic and muscle activation of the lower extremities", venue: "Journal of Physical Therapy Science", detail: "27(8), 2629–2632", doi: "10.1589/jpts.27.2629" },
      { year: 2014, authors: "Kim, Y., Lee, K., Moon, J., Koo, D., Park, J., Kim, K., & Shin, I.", title: "Effect of resistance training maintaining the joint angle-torque profile using a haptic-based machine on shoulder internal and external rotation", venue: "Journal of Physical Therapy Science", detail: "26(4), 525–528", doi: "10.1589/jpts.26.525" },
      { year: 2013, authors: "Moon, J., Shin, I., Kang, M., Kim, Y., Lee, K., Park, J., Kim, K., Hong, D., Koo, D., & O'Sullivan, D.", title: "The effect of shoulder flexion angles on the recruitment of upper-extremity muscles during isometric contraction", venue: "Journal of Physical Therapy Science", detail: "25(10), 1299–1301", doi: "10.1589/jpts.25.1299" },
      { year: 2012, authors: "Park, J., Kim, K., Hong, D., Moon, J., Koo, D., Kang, M., Shin, I., Kim, Y., & Lee, K.", title: "The shoulder abduction exercise with a haptic-based resistance training machine", venue: "International Journal of Precision Engineering and Manufacturing", detail: "13(12), 2239–2243", doi: "10.1007/s12541-012-0297-7" }
    ],
    domestic: [
      { year: 2026, authors: "구도훈, 권효순, 장경배, 은선덕", title: "장애인 아이스슬레지하키 선수의 주행 능력 향상을 위한 맞춤형 버킷 개발 및 운동학적 효과 분석: 사례연구", venue: "체육과학연구", detail: "37(1), 84–91", doi: "10.24985/kjss.2026.37.1.84", role: "first" },
      { year: 2025, authors: "구도훈, 노상근, 박병휘, 변세종, 방주", title: "발바닥 감각 자극 양말 착용이 균형 능력에 미치는 영향", venue: "중재학회지", detail: "2(1), 1–7", doi: "10.70033/joi.2025.2.1.1", role: "first" },
      { year: 2022, authors: "손지훈, 구도훈", title: "골프 스윙 시 선수와 비선수의 두부 분절 움직임 패턴 비교: 골프 헤드업에 관한 해석", venue: "한국융합과학회지", detail: "11(8), 115–126", doi: "10.24826/KSCS.11.8.8", role: "corr" },
      { year: 2022, authors: "손지훈, 구도훈", title: "골프 스윙 시 손과 클럽의 움직임 분석: 엘리트 선수와 비선수 비교", venue: "한국융합과학회지", detail: "11(9), 181–193", doi: "10.24826/KSCS.11.9.11", role: "corr" },
      { year: 2022, authors: "송명석, 최현석, 구도훈", title: "다운증후군 청소년의 등속성 근력 발현 특성", venue: "한국융합과학회지", detail: "11(4), 184–193", doi: "10.24826/KSCS.11.4.12", role: "corr" },
      { year: 2019, authors: "양종현, 구도훈, 이계산", title: "7m 드로 시 여자 핸드볼 골키퍼의 이상적인 방어 위치 탐색", venue: "한국체육학회지", detail: "58(6), 441–447", doi: "10.23949/kjpe.2019.07.58.6.35" },
      { year: 2019, authors: "Koo, D., Maeng, M., & Yang, J.", title: "Vertical stiffness and lower limb kinematic characteristics of children with Down syndrome during drop landing", venue: "한국운동역학회지 (Korean Journal of Sport Biomechanics)", detail: "29(3), 137–143", role: "first" },
      { year: 2017, authors: "Shin, J. H., Choi, H., Lee, J. A., Eun, S. D., Koo, D., Kim, J., Lee, S., & Cho, K.", title: "Dual task interference while walking in chronic stroke survivors", venue: "Physical Therapy Rehabilitation Science", detail: "6(3), 134–139", doi: "10.14474/ptrs.2017.6.3.134" },
      { year: 2014, authors: "이진택, 김혜영, 문제헌, 구도훈", title: "Modified Bruce Protocol을 사용한 지속적인 러닝 시 운동강도 증가에 따른 운동학적 안정성 평가", venue: "한국체육학회지 (자연과학)", detail: "53(3), 769–779" },
      { year: 2014, authors: "구도훈, 은선덕, 현보람, 권효순", title: "컴퓨터 디자인 기반 모노스키 버킷 사용에 따른 장애인 알파인 스키 선수의 운동학적 특성 변화 연구: 사례 연구", venue: "한국운동역학회지", detail: "24(4), 425–433", doi: "10.5103/KJSB.2014.24.4.425", role: "first" },
      { year: 2014, authors: "구도훈, 이민현, 권효순, 현보람, 은선덕", title: "체감형 스키 시뮬레이터 개발을 위한 플루크보겐 동작의 운동역학적 비교", venue: "한국운동역학회지", detail: "24(3), 189–199", doi: "10.5103/KJSB.2014.24.3.189", role: "first" },
      { year: 2013, authors: "Jang, K. B., Lee, K. W., & Koo, D.", title: "Development of the portable weighing scale automatic device for disabled wheelchair users", venue: "대한임베디드공학회논문지", detail: "8(1), 61–67", doi: "10.14372/IEMEK.2013.8.1.061" }
    ],
    // scope: 'intl' | 'dom'
    conf: [
      { year: 2019, scope: "dom", authors: "구도훈, 박재범", title: "뇌졸중 환자의 회복과 근육 모드", venue: "제57회 한국체육학회 학술대회" },
      { year: 2019, scope: "intl", authors: "Koo, D., Yoon, J. Y., Park, H., Kim, E. J., Jung, I. Y., Park, J., & Eun, S. D.", title: "Muscle mode changes between different physical functional level of stroke patients", venue: "13th Mediterranean Congress of Physical and Rehabilitation Medicine" },
      { year: 2019, scope: "intl", authors: "Park, H., Koo, D., Kim, E. J., Jung, I. Y., & Eun, S. D.", title: "The effect of selective trunk exercise on trunk control, balance and gait in people with chronic stroke", venue: "12th International Sports Science Conference" },
      { year: 2019, scope: "intl", authors: "Park, H., Koo, D., Kim, E. J., Jung, I. Y., & Eun, S. D.", title: "Even stroke patient who able to walk independently have deficits in postural control", venue: "13th ISPRM World Congress" },
      { year: 2019, scope: "dom", authors: "구도훈, 윤주연, 박지영, 박현주, 김은주, 정인애, 은선덕", title: "아급성기와 만성기 뇌졸중 환자의 체간 근육 제어기전 비교", venue: "2019 대한인간공학회 추계학술대회" },
      { year: 2019, scope: "dom", authors: "박현주, 구도훈, 김은주, 정인애, 박지영, 은선덕", title: "뇌졸중 장애인용 체간재활로봇의 사용성 평가 연구", venue: "2019 대한인간공학회 춘계학술대회" },
      { year: 2019, scope: "dom", authors: "구도훈, 박현주, 김은주, 정인애, 박지영, 은선덕", title: "뇌졸중 장애인의 기능수준에 따른 두부 및 상하부 체간의 움직임 비교 연구: 예비 연구", venue: "2019 대한인간공학회 춘계학술대회" },
      { year: 2018, scope: "intl", authors: "Koo, D., Park, H., Kim, E. J., Jung, I. A., Pathak, P., & Eun, S. D.", title: "A different kinematic synergy between normal and fast gait speed with stroke survivors", venue: "7th Asian Society of Sport Biomechanics Conference" },
      { year: 2018, scope: "intl", authors: "Park, H., Koo, D., & Eun, S. D.", title: "The individuals with chronic stroke have deficits in velocity-dependent adaptation of thorax-pelvic coordination", venue: "6th Asia-Oceanian Conference of Physical & Rehabilitation Medicine" },
      { year: 2018, scope: "dom", authors: "구도훈, 박현주, 김은주, 장영민, 박지영, 은선덕", title: "보행속도 변화에 따른 뇌졸중 장애인의 체간 움직임 분석 연구: 사례연구", venue: "2018 대한인간공학회 춘계학술대회" },
      { year: 2018, scope: "dom", authors: "이유진, 박현주, 구도훈, 이민영, 김은주, 장영민, 호승희, 은선덕", title: "사용자 맞춤형 체간 재활 운동용 고정장치 개발을 위한 요구사항 분석", venue: "2018 한국HCI학회 학술대회" },
      { year: 2018, scope: "dom", authors: "박현주, 구도훈, 이유진, 이민영, 김은주, 장영민, 호승희, 은선덕", title: "장애인용 체간재활로봇 개발을 위한 앉은 자세 유지 능력 평가 연구", venue: "2018 한국HCI학회 학술대회" },
      { year: 2017, scope: "dom", authors: "박현주, 구도훈, 이유진, 이민영, 김형식, 은선덕", title: "보행 궤적 기반 훈련이 보행 시 족저압력과 보행속도에 미치는 영향", venue: "제8차 대한의료로봇학회 학술대회" },
      { year: 2017, scope: "dom", authors: "구도훈, 박현주, 김형식, 은선덕", title: "뇌졸중 장애인의 보행 재활을 위한 전동형 보행훈련기기 콘셉트 개발", venue: "한국정밀공학회 춘계학술대회" },
      { year: 2017, scope: "intl", authors: "Koo, D., Eun, S. D., Kim, H. R., Cho, D. Y., Lim, J. E., Panday, S. B., & Pathak, P.", title: "Difference in seated postural control among different level of American Spinal Cord Injury Association (ASIA) impairment scales", venue: "Progress in Motor Control" },
      { year: 2017, scope: "dom", authors: "구도훈, 김형식, 박현주, 은선덕", title: "좌우 대칭형 보행 재활 기기를 활용한 편마비 장애인의 하지 근활성 패턴 변화 연구", venue: "2017 한국HCI학회 학술대회" },
      { year: 2016, scope: "dom", authors: "구도훈", title: "뇌졸중 장애인을 위한 파워 어시스트 기반의 보행재활로봇 인터페이스 개발연구", venue: "대한인간공학회 학술대회" },
      { year: 2016, scope: "intl", authors: "Xu, D., Shin, I., Panday, S. B., Koo, D., Park, J., Yang, J., Kim, K., & Moon, J.", title: "Differences of posture on push-off phase between actual speed skating and slide-board training", venue: "International Society of Biomechanics in Sports" },
      { year: 2016, scope: "intl", authors: "Koo, D., Cho, D. Y., Lim, J. E., Kim, H., Han, Z., & Kim, H. R.", title: "Muscle activation pattern between people with spinal cord injury and able bodied during dynamic sitting balance: a pilot study", venue: "Asian Society of Sport Biomechanics" },
      { year: 2016, scope: "intl", authors: "Eun, S. D., Kang, D., Park, H., Lim, M. J., Koo, D., Han, Z., Yeo, S. K., Kim, S. J., & Choi, J.", title: "Application of rehabilitation sports program in people with stroke", venue: "European Society of Physical and Rehabilitation Medicine" },
      { year: 2016, scope: "dom", authors: "김형식, 구도훈, 은선덕, 송원경, 김성필, 김호진", title: "보행훈련기기의 개발을 위한 사용성 평가연구", venue: "한국HCI학회 학술대회" },
      { year: 2016, scope: "dom", authors: "Pathak, P., Moon, J., Koo, D., Park, S., & Park, J.", title: "Regression based joint angle estimation for speed skating", venue: "한국운동역학회" },
      { year: 2016, scope: "dom", authors: "Koo, D., Kim, H., Park, H., Shin, J. H., & Eun, S. D.", title: "The effect of manual alternative gait training machine on static balance of people with stroke", venue: "대한인간공학회 학술대회" },
      { year: 2016, scope: "dom", authors: "Kang, D., Park, H., Koo, D., Lim, M., Han, Z., Kim, S. J., Choi, J. W., & Eun, S. D.", title: "Application of ICT in rehabilitation sports for cardio-respiratory endurance improvement in people with stroke", venue: "대한인간공학회 학술대회" },
      { year: 2016, scope: "dom", authors: "김형식, 구도훈, 임명준, 은선덕", title: "중증사지마비 장애인의 일상생활 보조를 위한 다관절 로봇암의 사용성 평가 연구", venue: "대한인간공학회 학술대회" },
      { year: 2015, scope: "dom", authors: "구도훈, 은선덕, 김형식, 송원경, 김성필, 임명준", title: "4절 링크 보행 운동기기의 보행 궤적 연구", venue: "한국정밀공학회 춘계학술대회" },
      { year: 2015, scope: "dom", authors: "구도훈, 양종현, 김기태, 문제헌, 시다르타, 박상훈, 최민준", title: "스피드스케이팅 동작 및 근전도 분석을 통한 웨어러블 코칭시스템 개발 방안", venue: "한국정밀공학회 춘계학술대회" },
      { year: 2015, scope: "intl", authors: "Koo, D., Lee, E., Cho, K., Jang, J. S., Oh, K. H., & Kweon, H. S.", title: "The effect of developed non-power fire evacuation assistive device on evacuation time of wheelchair users", venue: "RESNA Annual Conference" },
      { year: 2015, scope: "intl", authors: "Koo, D., Song, W. K., Kim, S. P., Kim, H., & Eun, S. D.", title: "Comparison of gait pattern with the 4 linked gait trainer (GTR) and treadmill gait", venue: "8th Asian-Pacific Conference on Biomechanics" },
      { year: 2014, scope: "dom", authors: "구도훈, 은선덕, 권효순", title: "The effect of mechanically manufactured alpine mono ski bucket on kinematic characteristics of ski athlete with disability", venue: "한국운동역학회" },
      { year: 2014, scope: "dom", authors: "구도훈, 권효순, 이민현, 은선덕", title: "체감형 스키 시뮬레이터와 설상 스키의 동작 유사성 연구", venue: "제15회 운동학학술대회" },
      { year: 2014, scope: "dom", authors: "현보람, 권효순, 이민현, 구도훈, 박무영, 김종진, 은선덕", title: "체감형 3차원 스키 시뮬레이터 개발을 위한 스키 턴 기술의 운동학적 특성 연구", venue: "한국HCI학회 학술대회" },
      { year: 2014, scope: "intl", authors: "Koo, D., Cho, K., Hyun, B., & Kweon, H. S.", title: "Development of non-power fire evacuation assistive device for wheelchair users", venue: "Conference on Rehabilitation Medicine and Health Care" },
      { year: 2013, scope: "dom", authors: "구도훈, 은선덕, 권효순, 이민현, 현보람, 박무영, 김종진", title: "체감형 스키 시뮬레이터 개발을 위한 스키 기술별 운동학적 특성 비교", venue: "한국정밀공학회 추계학술대회" },
      { year: 2013, scope: "dom", authors: "이경완, 구도훈, 은선덕, 장경배", title: "장애유형별 맞춤형 아이스슬레지가 장애인 국가대표 아이스하키선수의 턴 동작에 미치는 영향: 사례 연구", venue: "한국HCI학회 학술대회" },
      { year: 2013, scope: "intl", authors: "Jang, K. B., Lee, K. W., & Koo, D.", title: "Body pressure measuring device for the prevention against bedsores", venue: "Expert Scientific Meeting" },
      { year: 2013, scope: "intl", authors: "Lee, M., Jang, K. B., Koo, D., Kweon, H. S., Lee, K. W., Hyun, B., & Eun, S. D.", title: "Comparison of plantar foot pressure in the carving skiing according to level of expertise", venue: "Asia Pacific Conference on Biomechanics" },
      { year: 2012, scope: "dom", authors: "장경배, 이경완, 구도훈, 은선덕", title: "장애인 아이스하키선수를 위한 맞춤형 아이스슬레지 개발 연구", venue: "한국재활복지공학회" },
      { year: 2012, scope: "dom", authors: "구도훈, 이경완, 은선덕, 장경배", title: "맞춤형 버킷 장착 유무에 따른 아이스슬레지하키 경기력 비교 연구", venue: "한국운동역학회" },
      { year: 2012, scope: "dom", authors: "이경완, 구도훈, 장경배", title: "외회전 보행 교정을 위한 피드백 장치의 활용 및 평가", venue: "한국전기학회" }
    ],
    // 번호는 등록증 기준. 미국 특허 1건(16/954,954)은 출원번호입니다.
    patents: [
      { year: 2026, country: "KR", kind: "특허", title: "발바닥 감각 자극 양말", number: "10-2991222" },
      { year: 2024, country: "KR", kind: "특허", title: "발 감각 강화 양말", number: "10-2736218" },
      { year: 2021, country: "US", kind: "특허", title: "Upper and lower limb walking rehabilitation device", number: "US 11,202,934 B2" },
      { year: 2020, country: "US", kind: "특허", title: "Ankle muscle resistance-training apparatus", number: "Appl. 16/954,954" },
      { year: 2019, country: "KR", kind: "특허", title: "체간 재활 훈련용 보조 장치", number: "10-1939582" },
      { year: 2019, country: "KR", kind: "특허", title: "보행 재활 로봇 및 그 제어방법", number: "10-1939581" },
      { year: 2019, country: "KR", kind: "특허", title: "병렬 로봇을 이용한 체간 재활 장치", number: "10-2012348" },
      { year: 2019, country: "KR", kind: "디자인", title: "화상디자인이 표시된 디스플레이 패널", number: "30-1025106" },
      { year: 2019, country: "KR", kind: "디자인", title: "화상디자인이 표시된 디스플레이 패널", number: "30-1025107" },
      { year: 2018, country: "KR", kind: "특허", title: "보행 재활 로봇", number: "10-1934268" },
      { year: 2017, country: "KR", kind: "특허", title: "운동기구용 손잡이", number: "10-1742508" },
      { year: 2017, country: "KR", kind: "특허", title: "보행재활훈련용 발목 관절 각도 변화 유도 장치", number: "10-1765450" },
      { year: 2017, country: "KR", kind: "특허", title: "바퀴 이동기구를 위한 계단 대피 보조장치", number: "10-1717958" },
      { year: 2017, country: "KR", kind: "디자인", title: "장애인용 재활치료기", number: "30-0937454" },
      { year: 2016, country: "KR", kind: "특허", title: "상하지보행훈련기", number: "10-1661465" }
    ]
  },

  tools: {
    hardware: ["Vicon 동작분석 시스템", "Qualisys 동작분석 시스템", "Delsys Trigno 무선 근전도(EMG)", "Noraxon 근전도(EMG)", "AMTI 지면반력판(force plate)", "Novel Pedar-X 족저압 측정", "OptoGait 보행 분석", "카메라 기반 동작분석", "Stratasys uPrint SE Plus 3D 프린터"],
    software: ["Visual3D", "MATLAB", "Vicon Nexus", "Qualisys Track Manager", "Kwon3D", "Delsys·Noraxon EMG 분석", "Novel Pedar-X 분석", "OptoGait", "SolidWorks", "ImageJ", "SPSS"]
  },

  industry: {
    name: "㈜바디노드", nameEn: "BODYNODE",
    tagline: "Wearable for Better Movement",
    summary: "바디노드는 연구실의 생체역학 연구를 바탕으로 창업한 스포츠 테크 기업입니다. 발 형상과 움직임 데이터를 분석해 개인에게 맞는 감각 자극 구조를 설계하고, 이를 기능성 웨어러블 제품으로 구현합니다.",
    flow: [
      { step: "01", title: "다층 생체역학 평가", en: "Multi-layer Assessment", items: ["3D 발 스캔", "동작분석", "근전도(EMG) 분석", "생리 반응 측정"] },
      { step: "02", title: "AI 감각 설계 엔진", en: "Sensory Design Engine", items: ["압력중심(CoP) 이동 패턴 분석", "근활성 패턴 분석", "개인별 감각 자극 구조(Sensory Zone) 설계"] },
      { step: "03", title: "웨어러블 제품 구현", en: "Wearable Product", items: ["종목별 감각 자극 구조 적용", "개인 평가 데이터 기반 맞춤 구성", "브랜드 MOTIVIA"] }
    ],
    brand: {
      name: "MOTIVIA", slogan: "Move Better",
      summary: "MOTIVIA는 바디노드의 스포츠 웨어러블 브랜드입니다. 스포츠 활동 유형별 움직임 특성에 맞춰 발바닥 감각 자극 구조를 설계한 기능성 양말을 만듭니다.",
      uses: ["Running", "Golf", "Strength Training", "Daily Recovery"]
    },
    patents: [
      { title: "발바닥 감각 자극 양말", number: "제10-2991222호", date: "2026.07.10 등록" },
      { title: "발 감각 강화 양말", number: "제10-2736218호", date: "2024.11.26 등록" }
    ],
    programs: ["예비창업패키지 (2024, 중소벤처기업부)", "초기창업패키지 딥테크 (2025, 중소벤처기업부)"],
    evidenceDoi: "10.70033/joi.2025.2.1.1",
    links: [
      { label: "MOTIVIA 네이버 스토어", href: "https://smartstore.naver.com/motivia" }
    ]
  },

  // 학생용 포털. href를 실제 Google Drive/캘린더 링크로 바꾸세요. 접근 권한은 Google 계정으로 관리됩니다.
  portal: [
    { icon: "calendar", title: "연구실 일정", desc: "랩 미팅, 실험, 학회, 마감 일정 (Google 캘린더)", href: "#", todo: "공유 캘린더 링크" },
    { icon: "folder", title: "연구실 자료실", desc: "논문, 실험 프로토콜, 발표 자료 (Google Drive)", href: "#", todo: "공유 드라이브 링크" },
    { icon: "sheet", title: "주간 연구 진행 현황", desc: "학생별 주간 목표와 진행 상황 기록 (Google Sheets)", href: "#", todo: "진행 현황 시트 링크" },
    { icon: "device", title: "장비 예약", desc: "동작분석·근전도·지면반력 장비 사용 예약", href: "#", todo: "장비 예약 시트 링크" },
    { icon: "doc", title: "양식 모음", desc: "연구노트, IRB 신청 서류, 출장·구매 요청서", href: "#", todo: "양식 폴더 링크" },
    { icon: "shield", title: "연구실 규정·안전 수칙", desc: "실험실 사용 규칙, 연구 윤리, 참여자 데이터 익명화 지침", href: "#", todo: "규정 문서 링크" },
    { icon: "pen", title: "논문 작성 가이드", desc: "원고 구성, 통계 보고, 투고 전 체크리스트", href: "#", todo: "가이드 문서 링크" },
    { icon: "school", title: "전주대학교 학사 일정", desc: "대학원 학사 일정과 공지 (전주대학교 홈페이지)", href: "https://www.jj.ac.kr/" }
  ]
};
