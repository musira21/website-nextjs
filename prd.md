# PRD (Product Requirements Document)

# Executive Multi-Page Portfolio Website

### Kim Jang Whan | IT Project Manager & Smart Factory Consultant

---

## 1. 프로젝트 개요

### 목적

35년 이상의 제조 IT 경험과 프로젝트 수행 역량을 간결하게 전달하여, 잠재 고객과 의사결정권자에게 신뢰를 제공하는 임원급 포트폴리오를 구축한다.

### 대상 사용자

- 제조기업 CEO
- CIO 및 IT 임원
- 프로젝트 발주 담당자
- 협력사 및 고객사 의사결정자

### 제품 정보

| 항목     | 내용                                      |
| ------ | --------------------------------------- |
| 제품명    | Executive Portfolio Website             |
| 형태     | Next.js App Router 기반 멀티페이지 웹사이트       |
| 언어     | **영어(EN) / 한국어(KO) 다국어 지원**           |
| 디자인 컨셉 | Apple 스타일의 심플하고 고급스러운 인터페이스             |
| 플랫폼    | Desktop 중심 / Mobile 대응                  |
| 배포     | Vercel                                  |

---

## 2. 핵심 목표

방문자가 **홈 페이지 1분 이내**에 다음 내용을 이해할 수 있어야 한다.

> "Kim Jang Whan(김장환)은 제조IT 분야에서 35년 이상의 경험을 보유한 프로젝트 전문가이며, MES·ERP·스마트팩토리 구축을 수행할 수 있는 신뢰할 만한 컨설턴트다."

각 상세 페이지를 통해 전문 영역, 프로젝트 이력, 경력 수치, 연락처를 **별도 URL**에서 깊이 있게 확인할 수 있어야 한다.

---

## 3. 사이트맵 및 URL 구조

기존 원페이지(섹션 스크롤) 구조를 **메뉴별 독립 페이지**로 분리한다.

| 메뉴 | URL | 페이지명 (KO) | 기존 섹션 |
| --- | --- | --- | --- |
| Home | `/` | 홈 | SECTION 1. HERO |
| Expertise | `/expertise` | 전문 영역 | SECTION 2. EXPERTISE |
| Projects | `/projects` | 프로젝트 | SECTION 3. SELECTED PROJECTS |
| About | `/about` | 소개 | SECTION 4. SNAPSHOT |
| Contact | `/contact` | 연락처 | SECTION 5. CONTACT |

### 공통 레이아웃

- 모든 페이지는 **공통 Navbar + Footer**를 공유한다.
- Navbar는 현재 페이지(active)를 시각적으로 표시한다.
- Navbar에 **EN / KO 언어 선택** 버튼을 제공한다.
- 모바일에서는 Bootstrap Collapse Navbar를 사용한다.
- 페이지 간 이동은 **앵커 스크롤이 아닌 라우팅(Link)** 으로 처리한다.
- 메뉴·사이트명·페이지 콘텐츠·SEO 메타데이터는 **`lib/i18n/dictionaries/`** 에서 중앙 관리한다.
- 선택한 언어는 `localStorage`에 저장되어 재방문 시 유지된다.

### 다국어(i18n) 요구사항

| 항목 | 내용 |
| --- | --- |
| 지원 언어 | English (`en`), 한국어 (`ko`) |
| 전환 UI | Navbar 우측 `EN \| KO` 토글 |
| 저장 | `localStorage` key: `locale` |
| HTML lang | 선택 언어에 따라 `document.documentElement.lang` 갱신 |
| 페이지 제목 | `DocumentTitleSync`로 locale 변경 시 동적 갱신 |
| 콘텐츠 파일 | `lib/i18n/dictionaries/en.ts`, `ko.ts` |

---

## 4. 페이지별 상세 요구사항

### PAGE 1. HOME (`/`)

첫 화면에서 "누구인지"를 설명한다.

#### 구성 요소

- 프로필 사진 (`public/images/profile.png`)
- 이름
- 직함
- 핵심 소개 문구
- 전문 영역 태그 6개 (MES, ERP, EAI, PM/PMO, Smart Factory, **AX Transformation**)
- CTA 버튼 (다른 페이지로 이동)
- Expertise / Projects / About 요약 카드 3개

#### 표시 문구 (EN)

Kim Jang Whan

IT Project Manager  
Smart Factory Consultant

35 Years of Experience in MES, ERP and Enterprise Transformation.

#### 표시 문구 (KO)

Kim Jang Whan

IT 프로젝트 매니저  
스마트팩토리 컨설턴트

MES, ERP, 기업 전환 분야 35년의 경험

#### CTA

- View Projects / 프로젝트 보기 → `/projects`
- Contact Me / 연락하기 → `/contact`

---

### PAGE 2. EXPERTISE (`/expertise`)

"무엇을 잘하는지"를 보여준다.

#### 전문 영역 (6개)

- MES
- ERP
- EAI Integration
- PM / PMO
- Smart Factory
- **AX Transformation** *(기존 Digital Transformation에서 변경)*

#### 표현 방식

- 아이콘과 키워드 중심의 **6개 카드** (Bootstrap Grid / Card)
- 카드 클릭 시 해당 영역 설명 + bullet 3개 펼침
- 하단: Assess → Design → Deliver & Stabilize 3단계
- Projects / Contact CTA

#### 예시

MES  
Manufacturing Execution Systems

ERP  
Enterprise Process Innovation

PM/PMO  
Large Scale Project Leadership

AX Transformation  
Enterprise Change & AX Modernization

---

### PAGE 3. PROJECTS (`/projects`)

"무엇을 해왔는지"를 보여준다.

#### 대표 프로젝트 3건

---

#### 효성TNS MES 구축

- 역할 : PM / Analysis Leader
- 수행 내용 : MES 구축 및 현장 적용
- 성과 : 생산 가시성 향상

---

#### ERP–MES–PLM 통합 구축

- 역할 : PMO
- 수행 내용 : 전사 시스템 통합 및 Cut-over 수행
- 성과 : 안정적인 전환 완료

---

#### MES 개선 및 EAI 전환

- 역할 : Lead Consultant
- 수행 내용 : DBLink 기반 인터페이스의 EAI 전환
- 성과 : 인터페이스 안정성 확보

#### 표현 방식

- 프로젝트별 Card + 상세 펼침 (수행 범위 / 주요 성과물)
- 공통 delivery 특성 3가지
- Contact CTA

---

### PAGE 4. ABOUT (`/about`)

숫자로 신뢰를 전달한다. (기존 SNAPSHOT 섹션)

| 항목         | 수치        |
| ---------- | --------- |
| Experience | 35+ Years |
| Projects   | 50+       |
| Industries | 10+       |
| Interfaces | 100+      |

#### 표현 방식

- Bootstrap Grid 기반 4열 통계 카드
- Count-up Animation 적용 (Client Component, Intersection Observer)
- 경력 요약 3문단 + 전문 역량 3가지
- Projects / Contact CTA

---

### PAGE 5. CONTACT (`/contact`)

"어떻게 연락할 수 있는지"를 안내한다.

#### 메시지

EN: Let's Build Better Manufacturing Together.  
KO: 더 나은 제조업을 함께 만들어 갑니다

#### 연락처

Email  
[jwkim@k-loadrunner.com](mailto:jwkim@k-loadrunner.com)

GitHub

LinkedIn

#### CTA

- Send Email / 이메일 보내기 (mailto 링크)

#### 표현 방식

- 연락처 채널 카드 + 문의 주제 3가지
- Contact Form은 1차 범위에서 **제외** (mailto 우선)

---

## 5. 디자인 원칙

### 디자인 키워드

- Minimal
- Executive
- Professional
- Elegant

### 색상

| 구분         | 색상      |
| ---------- | ------- |
| Primary    | #111111 |
| Background | #FFFFFF |
| Accent     | #F5F5F7 |
| CTA        | #0071E3 |

### 스타일 가이드

- 넓은 여백
- 큰 타이포그래피
- 최소한의 애니메이션 (fade-up, count-up)
- 카드 수 최소화
- **페이지 네비게이션 중심 UX**
- Bootstrap 컴포넌트 + 페이지별 CSS (`hero.css`, `expertise.css` 등)

---

## 6. 기술 스택

| 항목              | 기술                         |
| --------------- | -------------------------- |
| Framework       | Next.js (App Router)       |
| Language        | TypeScript                 |
| UI Library      | React Bootstrap            |
| Styling         | Bootstrap 5                  |
| Icons           | Bootstrap Icons              |
| i18n            | Context API + dictionary files |
| Animation       | CSS / Client Component       |
| Deployment      | Vercel                     |
| Version Control | GitHub                     |

### Next.js 적용 원칙

- **App Router** 기반 파일 시스템 라우팅
- Count-up, Navbar Collapse, 언어 전환 등은 Client Component (`"use client"`)
- `next/link`로 페이지 간 이동
- `next/image`로 프로필 이미지 최적화
- 페이지별 `metadata` — EN 기본값, runtime title은 locale 연동

---

## 7. 폴더 구조

```
website-nextjs/
├─ app/
│  ├─ layout.tsx              # Navbar, Footer, LanguageProvider, Bootstrap CSS
│  ├─ page.tsx                # HOME (/)
│  ├─ globals.css
│  ├─ expertise/page.tsx
│  ├─ projects/page.tsx
│  ├─ about/page.tsx
│  └─ contact/page.tsx
│
├─ components/
│  ├─ providers/
│  │  └─ LanguageProvider.tsx # locale Context, localStorage
│  ├─ layout/
│  │  ├─ SiteNavbar.tsx       # Navbar + LanguageSwitcher
│  │  ├─ SiteFooter.tsx
│  │  ├─ LanguageSwitcher.tsx
│  │  └─ DocumentTitleSync.tsx
│  ├─ home/                   # HeroSection, HeroProfile, ...
│  ├─ expertise/              # ExpertiseSection, ExpertiseCard, ...
│  ├─ projects/               # ProjectsSection, ProjectCard, ...
│  ├─ about/                  # AboutSection, StatCard, ...
│  └─ contact/                # ContactSection, ...
│
├─ lib/
│  ├─ i18n/
│  │  ├─ types.ts
│  │  ├─ index.ts
│  │  └─ dictionaries/
│  │     ├─ en.ts             # 영어 콘텐츠 (Single Source)
│  │     └─ ko.ts             # 한국어 콘텐츠
│  └─ site-config.ts          # 사이트 기본 설정 (fallback SEO)
│
├─ public/
│  └─ images/
│     └─ profile.png
│
├─ prd.md
├─ package.json
└─ next.config.ts
```

### 공유 파일 역할

| 파일 | 역할 |
| --- | --- |
| `lib/i18n/dictionaries/en.ts` | 영어 전체 콘텐츠 (타입 기준) |
| `lib/i18n/dictionaries/ko.ts` | 한국어 전체 콘텐츠 |
| `components/providers/LanguageProvider.tsx` | locale 상태·`useI18n()` hook |
| `components/layout/LanguageSwitcher.tsx` | EN/KO 토글 UI |
| `components/layout/DocumentTitleSync.tsx` | locale별 브라우저 title 갱신 |
| `lib/site-config.ts` | 정적 metadata fallback |

### 콘텐츠 수정 가이드

| 수정 대상 | 파일 |
| --- | --- |
| 영어 문구 | `lib/i18n/dictionaries/en.ts` |
| 한국어 문구 | `lib/i18n/dictionaries/ko.ts` |
| GitHub/LinkedIn URL | `contact.channels` (en/ko 각각) |

---

## 8. 네비게이션 및 사용자 흐름

### 글로벌 메뉴

```
EN: Home | Expertise | Projects | About | Contact | [EN KO]
KO: 홈 | 전문 영역 | 프로젝트 | 소개 | 연락처 | [EN KO]
```

### 사용자 흐름

```
Home (/)
  ├─→ Expertise (/expertise)
  ├─→ Projects (/projects)
  ├─→ About (/about)
  └─→ Contact (/contact)
```

### SEO / 메타데이터

| URL | EN title | KO title |
| --- | --- | --- |
| `/` | Kim Jang Whan \| IT PM & Smart Factory Consultant | Kim Jang Whan \| IT PM & 스마트팩토리 컨설턴트 |
| `/expertise` | Expertise \| Kim Jang Whan | 전문 영역 \| Kim Jang Whan |
| `/projects` | Projects \| Kim Jang Whan | 프로젝트 \| Kim Jang Whan |
| `/about` | About \| Kim Jang Whan | 소개 \| Kim Jang Whan |
| `/contact` | Contact \| Kim Jang Whan | 연락처 \| Kim Jang Whan |

---

## 9. 성공 기준

방문자가 **홈 및 관련 페이지**를 본 후 다음과 같이 인식하면 성공이다.

> "Kim Jang Whan은 제조IT 분야의 경험이 풍부하며, 우리 회사의 스마트팩토리 및 시스템 구축 프로젝트를 맡길 수 있는 검증된 전문가다."

### 기술적 성공 기준

- 5개 URL 정상 라우팅 및 Navbar active 표시
- EN/KO 전환 시 **모든 페이지 콘텐츠** 즉시 반영
- Mobile / Desktop 반응형
- Vercel 배포 후 모든 페이지·언어 접근 가능

---

## 10. 변경 이력 (주요)

| 일자 | 변경 내용 |
| --- | --- |
| 초기 | React/Vite 원페이지 → Next.js 멀티페이지 |
| 구조 | Tailwind → Bootstrap 5 + react-bootstrap |
| 이름 | Kim Jang Hwan → **Kim Jang Whan** |
| 용어 | Digital Transformation → **AX Transformation** |
| i18n | **영어/한국어 다국어** (Navbar EN/KO, dictionary 기반) |

---

## 한 줄 컨셉

> Less Information. More Trust.

필요한 정보만으로 전문성을 증명하는 임원급 포트폴리오 — **페이지별로, 명확하게, 두 언어로.**
