import type { Dictionary } from "@/lib/i18n/types";

export const ko: Dictionary = {
  site: {
    name: "Kim Jang Whan",
    tagline: "IT 프로젝트 매니저 & 스마트팩토리 컨설턴트",
  },
  nav: {
    home: "홈",
    expertise: "전문 영역",
    projects: "프로젝트",
    about: "소개",
    contact: "연락처",
  },
  language: {
    label: "언어",
    en: "EN",
    ko: "KO",
  },
  metadata: {
    homeTitle: "Kim Jang Whan | IT PM & 스마트팩토리 컨설턴트",
    homeDescription:
      "35년 이상의 MES·ERP·스마트팩토리 제조 IT 전문가",
    expertiseTitle: "전문 영역",
    expertiseDescription: "MES, ERP, EAI, PMO, Smart Factory, AX 전환",
    projectsTitle: "프로젝트",
    projectsDescription: "대표 프로젝트 및 수행 성과",
    aboutTitle: "소개",
    aboutDescription: "35년 이상 경력, 50건 이상 프로젝트 수행",
    contactTitle: "연락처",
    contactDescription: "프로젝트 문의 및 연락처",
    titleTemplate: "%s | Kim Jang Whan",
  },
  common: {
    viewProjects: "프로젝트 보기",
    contactMe: "연락하기",
    sendEmail: "이메일 보내기",
    learnMore: "자세히 보기",
    role: "역할",
    scope: "수행 내용",
    outcome: "성과",
    viewProgramDetails: "상세 내용 보기",
    hideProgramDetails: "상세 내용 닫기",
    programScope: "수행 범위",
    keyDeliverables: "주요 성과물",
    viewExpertise: "전문 영역 보기",
    viewAbout: "소개 보기",
  },
  hero: {
    profileImage: "/images/profile.png",
    profileAlt: "Kim Jang Whan, IT 프로젝트 매니저 및 스마트팩토리 컨설턴트",
    profileCaption: "제조 IT · 프로그램 리더십 · 스마트팩토리",
    experienceBadge: "35년+",
    eyebrow: "임원급 IT 리더십 · 스마트 제조",
    name: "Kim Jang Whan",
    roles: ["IT 프로젝트 매니저", "스마트팩토리 컨설턴트"],
    headline: "MES, ERP, 기업 전환 분야 35년의 경험",
    summary:
      "제조기업이 대규모 IT 프로그램을 설계·구축·안정화할 수 있도록 지원합니다. 현장 MES, ERP 현대화, EAI 통합, PMO 리더십, 스마트팩토리 전환까지 폭넓은 경험을 보유하고 있습니다.",
    valueProposition:
      "경영진과 현장 리더가 복잡한 운영 요구사항을 신뢰할 수 있는 생산 시스템으로 전환할 수 있도록 돕습니다.",
    expertiseTags: [
      { icon: "bi-gear-wide-connected", label: "MES" },
      { icon: "bi-building-gear", label: "ERP" },
      { icon: "bi-diagram-3", label: "EAI 통합" },
      { icon: "bi-kanban", label: "PM / PMO" },
      { icon: "bi-cpu", label: "Smart Factory" },
      { icon: "bi-arrow-repeat", label: "AX Transformation" },
    ],
    credentials: [
      { value: "35+", label: "년 경력" },
      { value: "50+", label: "프로젝트" },
      { value: "10+", label: "산업군" },
      { value: "100+", label: "인터페이스" },
    ],
    quickNavEyebrow: "포트폴리오 둘러보기",
    quickNavTitle: "의사결정자가 빠르게 핵심을 파악할 수 있도록 구성했습니다",
    quickLinks: [
      {
        href: "/expertise",
        title: "핵심 전문 영역",
        description: "MES, ERP, EAI, PMO, 스마트팩토리, AX 전환 역량",
        icon: "bi-stars",
        accent: "expertise",
      },
      {
        href: "/projects",
        title: "대표 프로젝트",
        description: "MES 구축, ERP 통합, Cut-over 리더십 사례",
        icon: "bi-trophy",
        accent: "projects",
      },
      {
        href: "/about",
        title: "경력 한눈에 보기",
        description: "경력의 깊이, 수행 규모, 산업군별 영향력",
        icon: "bi-bar-chart-line-fill",
        accent: "about",
      },
    ],
  },
  expertise: {
    intro: {
      eyebrow: "핵심 역량",
      title: "전문 영역",
      headline: "깊이, 실행력, 거버넌스가 중요한 제조 IT 영역",
      summary:
        "35년 이상의 산업 IT 경험을 바탕으로, 현장 운영과 전사 시스템을 연결하는 프로그램을 수행해 왔습니다. 비즈니스 속도, 기술적 완성도, 생산 안정성의 균형을 중시합니다.",
      focusAreas: [
        "현장과 전사 시스템 통합",
        "Cut-over 및 안정화 리더십",
        "경영진 보고 및 PMO 거버넌스",
      ],
    },
    grid: {
      title: "제조 IT 리더십 6대 영역",
      lead: "영역을 선택하면 수행 범위, 핵심 역량, 일반적인 성과를 확인할 수 있습니다.",
    },
    items: [
      {
        id: "mes",
        title: "MES",
        subtitle: "Manufacturing Execution Systems · 제조 실행 시스템",
        icon: "bi-gear-wide-connected",
        description:
          "복잡한 제조 환경에서 생산 가시성, 추적성, 운영 통제력을 높이는 MES 솔루션을 설계하고 구현합니다.",
        highlights: [
          "현장 공정 분석 및 MES 요구사항·Gap 분석",
          "생산 추적, 재공(WIP), 품질 워크플로우 구현",
          "현장 팀과 함께하는 단계별 적용 및 운영 준비",
        ],
        accent: "mes",
      },
      {
        id: "erp",
        title: "ERP",
        subtitle: "Enterprise Process Innovation · 전사 프로세스 혁신",
        icon: "bi-building-gear",
        description:
          "ERP 추진 과제를 제조 현실에 맞게 정렬합니다. 마스터 데이터, 프로세스, 조직 변화가 지속 가능한 성과로 이어지도록 지원합니다.",
        highlights: [
          "제조 모듈 정렬 및 프로세스 재설계",
          "부서 간 업무 흐름 표준화",
          "ERP 현대화 프로그램의 사업성 검토 지원",
        ],
        accent: "erp",
      },
      {
        id: "eai",
        title: "EAI 통합",
        subtitle: "Enterprise Application Integration · 기업 애플리케이션 통합",
        icon: "bi-diagram-3",
        description:
          "취약한 일대일(P2P) 인터페이스를 견고한 통합 아키텍처로 전환하여 신뢰성과 유지보수성을 높입니다.",
        highlights: [
          "DBLink 기반 인터페이스의 EAI 전환 및 구조 정비",
          "MES·ERP·PLM 통합 설계 및 안정화",
          "인터페이스 거버넌스, 모니터링, 장애 복구 계획",
        ],
        accent: "eai",
      },
      {
        id: "pmo",
        title: "PM / PMO",
        subtitle: "Large Scale Project Leadership · 대규모 프로젝트 리더십",
        icon: "bi-kanban",
        description:
          "다수 협력사·다수 사업장 프로그램을 명확한 거버넌스, 리스크 관리, 경영진 가시성으로 착수부터 Cut-over까지 이끕니다.",
        highlights: [
          "프로그램 계획, 리스크·이슈 관리, Steering Committee 지원",
          "협력사 조율 및 마일스톤 기반 일정·품질 관리",
          "Cut-over 리허설, Hypercare, 안정화 리더십",
        ],
        accent: "pmo",
      },
      {
        id: "smart-factory",
        title: "Smart Factory",
        subtitle: "Connected Operations & Intelligence · 연결형 스마트 운영",
        icon: "bi-cpu",
        description:
          "스마트팩토리 비전을 단계적이고 실행 가능한 로드맵으로 구체화합니다. 설비, 시스템, 사람을 연결하되 현재 생산을 방해하지 않습니다.",
        highlights: [
          "운영 데이터 기반 및 시스템 연결 전략",
          "가시성·품질·효율 중심 유스케이스 우선순위 설정",
          "측정 가능한 성과를 목표로 한 파일럿-확산 계획",
        ],
        accent: "smart",
      },
      {
        id: "ax-transformation",
        title: "AX Transformation",
        subtitle: "Enterprise Change & AX Modernization · AX 기반 기업 혁신",
        icon: "bi-arrow-repeat",
        description:
          "기술 도입, 프로세스 개선, 이해관계자 정렬을 아우르는 AX(AI Transformation) 기반 현대화를 이끕니다.",
        highlights: [
          "전환 로드맵 및 단계별 투자 계획",
          "운영 연속성을 보장하는 레거시 현대화",
          "IT·운영·경영 조직을 아우르는 변화 리더십",
        ],
        accent: "ax",
      },
    ],
    approach: {
      title: "가치 전달 방식",
      summary:
        "모든 프로젝트는 초기 불확실성을 줄이고, 생산 연속성을 보호하며, 현장이 자신 있게 운영할 수 있는 시스템을 남기도록 설계합니다.",
      steps: [
        {
          icon: "bi-search",
          title: "진단 (Assess)",
          description:
            "설계에 앞서 비즈니스 목표, 운영 제약, 통합 환경을 명확히 정의합니다.",
        },
        {
          icon: "bi-bezier2",
          title: "설계 (Design)",
          description:
            "목표 아키텍처, 추진 단계, 거버넌스 모델, Cut-over 전략을 경영진 기대에 맞게 수립합니다.",
        },
        {
          icon: "bi-shield-check",
          title: "실행 및 안정화 (Deliver & Stabilize)",
          description:
            "PMO 체계로 실행한 뒤, KPI와 사용자 신뢰가 회복될 때까지 Hypercare 단계로 전환합니다.",
        },
      ],
    },
    cta: {
      eyebrow: "다음 단계",
      title: "이 역량이 실제 프로젝트에서 어떻게 구현되었는지 확인해 보세요",
      text: "MES, ERP 통합, EAI 전환 대표 사례를 검토하거나, 제조 IT 과제에 대해 논의해 보세요.",
    },
  },
  projects: {
    intro: {
      eyebrow: "대표 프로그램",
      title: "프로젝트",
      headline: "경영 책임 하에 수행한 대표 제조 IT 프로그램",
      summary:
        "복잡하고 생산이 핵심인 과제로, 체계적인 통합, Cut-over 계획, 이해관계자 정렬이 필수였던 프로젝트들을 소개합니다.",
      metrics: [
        { value: "3", label: "대표 사례" },
        { value: "PMO", label: "거버넌스 중심 수행" },
        { value: "Cut-over", label: "생산 전환 전문" },
      ],
    },
    list: {
      title: "대표 프로젝트",
      lead: "MES 구축, 전사 통합, 인터페이스 현대화 리더십을 보여주는 3건의 프로그램",
    },
    items: [
      {
        id: "hyosung-tns-mes",
        title: "효성TNS MES 구축",
        subtitle: "Hyosung TNS MES Implementation",
        role: "PM / Analysis Leader",
        summary: "MES 구축 및 현장 적용",
        outcome: "생산 가시성 향상",
        icon: "bi-gear-wide-connected",
        domain: "MES · 현장 운영",
        scope: [
          "제조 공정 분석 및 MES 요구사항 정의",
          "운영·품질 팀과 함께한 현장 적용 계획",
          "작업장·재공(WIP) 추적 기반 생산 가시성 설계",
        ],
        deliverables: [
          "현장 운영에 맞춘 MES 기능 범위 확정",
          "현장 정착 지원 및 운영 인수인계 준비",
          "관리자·감독자 대상 생산 가시성 향상",
        ],
        accent: "mes",
      },
      {
        id: "erp-mes-plm-integration",
        title: "ERP–MES–PLM 통합 구축",
        subtitle: "Enterprise ERP · MES · PLM Integration",
        role: "PMO",
        summary: "전사 시스템 통합 및 Cut-over 수행",
        outcome: "안정적인 전환 완료",
        icon: "bi-diagram-3-fill",
        domain: "전사 시스템 통합",
        scope: [
          "ERP, MES, PLM 간 통합 계획 수립",
          "Cut-over 전략, 리허설, Hypercare 거버넌스",
          "다수 협력사 대상 마일스톤 기반 일정·품질 관리",
        ],
        deliverables: [
          "제조 영역 전반의 통합 업무 흐름",
          "운영 리스크를 줄인 안정적 생산 전환",
          "경영진·발주처 보고를 위한 PMO 체계",
        ],
        accent: "integration",
      },
      {
        id: "mes-eai-transformation",
        title: "MES 개선 및 EAI 전환",
        subtitle: "MES Enhancement & EAI Transformation",
        role: "Lead Consultant",
        summary: "DBLink 기반 인터페이스의 EAI 전환",
        outcome: "인터페이스 안정성 확보",
        icon: "bi-shuffle",
        domain: "EAI · 인터페이스 현대화",
        scope: [
          "레거시 DBLink 기반 인터페이스 의존성 분석",
          "목표 EAI 아키텍처 설계 및 전환 순서 수립",
          "생산 핵심 인터페이스 안정화 계획",
        ],
        deliverables: [
          "시스템 간 연결 취약성 감소",
          "MES 및 연계 시스템의 유지보수 가능한 통합 계층",
          "운영 부하 상황에서도 안정적인 인터페이스 신뢰성",
        ],
        accent: "eai",
      },
    ],
    themes: {
      title: "공통된 수행 특성",
      summary:
        "기술 구현을 넘어 생산 연속성, 명확한 의사결정, 경영진·현장의 신뢰가 함께 요구되었습니다.",
      items: [
        {
          icon: "bi-people-fill",
          title: "이해관계자 정렬",
          description:
            "경영진, IT, 협력사, 현장 리더가 범위·리스크·준비 상태를 공유하도록 연결합니다.",
        },
        {
          icon: "bi-calendar2-check-fill",
          title: "Cut-over 체계",
          description:
            "리허설, 롤백 경로, Hypercare로 Go-live 시 생산 안정성과 사용자 신뢰를 보호합니다.",
        },
        {
          icon: "bi-graph-up-arrow",
          title: "측정 가능한 성과",
          description:
            "프로젝트 종료일이 아니라 가시성, 안정성, 전환 성공으로 결과를 정의합니다.",
        },
      ],
    },
    cta: {
      eyebrow: "프로젝트 문의",
      title: "MES, ERP, 통합 프로그램을 계획 중이신가요?",
      text: "제조 IT 과제, 수행 제약, Cut-over 일정에 대해 논의해 보세요. 실행 전 범위, 리스크, 프로그램 구조를 함께 검토할 수 있습니다.",
    },
  },
  about: {
    intro: {
      eyebrow: "경력 한눈에 보기",
      title: "소개",
      headline: "제조 IT의 깊이, 실행력, 신뢰를 쌓아온 경력",
      summary:
        "30년 이상 제조 조직의 운영 현대화, 전사 시스템 통합, 생산 핵심 IT 프로그램 안정화를 지원해 왔습니다.",
    },
    stats: {
      title: "수치로 보는 수행 규모",
      lead: "실행력, 통합 경험, 운영 안정성에 초점을 맞춘 장기 제조 IT 경력의 핵심 지표",
      items: [
        {
          id: "experience",
          label: "경력",
          value: 35,
          suffix: "년+",
          icon: "bi-calendar-check-fill",
          caption: "제조 IT 및 기업 전환 분야 지속적 리더십",
        },
        {
          id: "projects",
          label: "프로젝트",
          value: 50,
          suffix: "+",
          icon: "bi-briefcase-fill",
          caption: "MES, ERP, 통합, 현대화 프로그램",
        },
        {
          id: "industries",
          label: "산업군",
          value: 10,
          suffix: "+",
          icon: "bi-buildings-fill",
          caption: "다양한 제조 환경에서의 수행 경험",
        },
        {
          id: "interfaces",
          label: "인터페이스",
          value: 100,
          suffix: "+",
          icon: "bi-diagram-3-fill",
          caption: "MES, ERP, PLM 및 연계 시스템 통합",
        },
      ],
    },
    summary: {
      title: "경력 요약",
      paragraphs: [
        "Kim Jang Whan은 35년 이상 제조 IT 프로그램을 리드한 IT 프로젝트 매니저이자 스마트팩토리 컨설턴트입니다. 현장 MES, ERP 통합, EAI 현대화, PMO 주도 Cut-over까지 폭넓은 경험을 보유하고 있습니다.",
        "생산 우선(Production-first) 원칙 아래 경영 목표와 현장 현실을 연결하고, 전환 과정에서 공장 가동 연속성을 보호하며, Go-live 이후 현장이 신뢰할 수 있는 시스템을 구축합니다.",
        "복잡하고 다수 협력사가 관여하며 경영진 주목도가 높은 프로그램—체계적 거버넌스, 인터페이스 안정성, 명확한 커뮤니케이션이 기술 설계만큼 중요한 과제에서 engagement됩니다.",
      ],
    },
    pillars: {
      title: "전문 역량",
      items: [
        {
          icon: "bi-layers-fill",
          title: "도메인 전문성",
          description:
            "실제 제조 환경의 제약 속에서 MES, ERP, EAI, 스마트팩토리 아키텍처에 대한 깊은 이해",
        },
        {
          icon: "bi-compass-fill",
          title: "프로그램 리더십",
          description:
            "대규모 과제 PM·PMO, 협력사 조율, 경영진 Steering 지원",
        },
        {
          icon: "bi-shield-check",
          title: "운영 신뢰",
          description:
            "Cut-over 준비, Hypercare, 안정화를 통해 현장의 운영 자신감 회복",
        },
      ],
    },
    cta: {
      eyebrow: "더 알아보기",
      title: "이 수치 뒤의 프로젝트와 전문 영역을 확인해 보세요",
      text: "대표 프로젝트 사례와 제조 IT 전환을 지원하는 핵심 역량을 살펴보세요.",
    },
  },
  contact: {
    email: "jwkim@k-loadrunner.com",
    intro: {
      eyebrow: "문의하기",
      title: "연락처",
      headline: "더 나은 제조업을 함께 만들어 갑니다",
      summary:
        "MES 도입, ERP 통합, EAI 현대화, PMO 주도 전환 프로그램을 계획 중이라면 범위, 일정, 수행 방식에 대해 편하게 논의해 주세요.",
      responseNote:
        "보통 1~2 영업일 내 회신합니다. 긴급 Cut-over 지원이 필요하시면 메일에 일정을 함께 적어 주세요.",
    },
    channels: [
      {
        id: "email",
        label: "이메일",
        display: "jwkim@k-loadrunner.com",
        icon: "bi-envelope-fill",
        description: "프로젝트 문의, 범위 논의, 경영진 소개에 가장 적합합니다",
      },
      {
        id: "github",
        label: "GitHub",
        display: "GitHub 프로필",
        icon: "bi-github",
        description: "기술 배경 및 코드 관련 활동을 확인할 수 있습니다",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        display: "LinkedIn 프로필",
        icon: "bi-linkedin",
        description: "프로페셔널 네트워킹 및 프로그램 리더십 맥락 공유",
      },
    ],
    engagement: {
      title: "주요 문의 주제",
      lead: "첫 대화에서 실행 가능성, 수행 방식, 다음 단계를 논의할 수 있도록 과제 개요를 간략히 공유해 주세요.",
      beforeYouWrite: "작성 전 참고",
      items: [
        {
          icon: "bi-gear-wide-connected",
          title: "MES · 현장 프로그램",
          description: "신규 구축, 공장별 적용, 생산 가시성 개선, MES 안정화",
        },
        {
          icon: "bi-diagram-3-fill",
          title: "ERP · MES · PLM 통합",
          description: "전사 통합 계획, Cut-over 전략, 다중 시스템 프로그램 거버넌스",
        },
        {
          icon: "bi-kanban-fill",
          title: "PMO · 전환 리더십",
          description: "대규모 수행 관리, 협력사 조율, 경영진 보고 체계",
        },
      ],
    },
    closing: {
      eyebrow: "시작할 준비가 되셨나요?",
      text: "프로젝트 논의는 이메일이 가장 빠릅니다. 회사·산업 맥락, 과제 범위, 희망 일정을 함께 알려주시면 첫 논의가 더욱 효율적입니다.",
    },
    cta: {
      label: "이메일 보내기",
      subject: "제조 IT 프로젝트 문의",
      body: "안녕하세요 Kim Jang Whan님,%0D%0A%0D%0A아래 과제에 대해 논의하고 싶습니다.%0D%0A%0D%0A- 회사 / 산업:%0D%0A- 프로젝트 범위:%0D%0A- 희망 일정:%0D%0A%0D%0A감사합니다.",
    },
  },
};
