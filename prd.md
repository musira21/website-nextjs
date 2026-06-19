# PRD (Product Requirements Document)

# Executive Multi-Page Portfolio Website

### Kim Jang Hwan | IT Project Manager & Smart Factory Consultant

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
| 디자인 컨셉 | Apple 스타일의 심플하고 고급스러운 인터페이스             |
| 플랫폼    | Desktop 중심 / Mobile 대응                  |
| 배포     | Vercel                                  |

---

## 2. 핵심 목표

방문자가 **홈 페이지 1분 이내**에 다음 내용을 이해할 수 있어야 한다.

> "김장환은 제조IT 분야에서 35년 이상의 경험을 보유한 프로젝트 전문가이며, MES·ERP·스마트팩토리 구축을 수행할 수 있는 신뢰할 만한 컨설턴트다."

각 상세 페이지를 통해 전문 영역, 프로젝트 이력, 경력 수치, 연락처를 **별도 URL**에서 깊이 있게 확인할 수 있어야 한다.

---

## 3. 사이트맵 및 URL 구조

기존 원페이지(섹션 스크롤) 구조를 **메뉴별 독립 페이지**로 분리한다.

| 메뉴 | URL | 페이지명 | 기존 섹션 |
| --- | --- | --- | --- |
| Home | `/` | 홈 | SECTION 1. HERO |
| Expertise | `/expertise` | 전문 영역 | SECTION 2. EXPERTISE |
| Projects | `/projects` | 대표 프로젝트 | SECTION 3. SELECTED PROJECTS |
| About | `/about` | 경력 스냅샷 | SECTION 4. SNAPSHOT |
| Contact | `/contact` | 연락처 | SECTION 5. CONTACT |

### 공통 레이아웃

- 모든 페이지는 **공통 Navbar + Footer**를 공유한다.
- Navbar는 현재 페이지(active)를 시각적으로 표시한다.
- 모바일에서는 Bootstrap Collapse Navbar를 사용한다.
- 페이지 간 이동은 **앵커 스크롤이 아닌 라우팅(Link)** 으로 처리한다.
- Home(`/`)을 제외한 서브 페이지는 **`PageSection`** 컴포넌트로 페이지 제목·컨테이너 레이아웃을 통일한다.
- 메뉴·사이트명·SEO 메타데이터는 **`lib/site-config.ts`** 에서 중앙 관리한다.

---

## 4. 페이지별 상세 요구사항

### PAGE 1. HOME (`/`)

첫 화면에서 "누구인지"를 설명한다.

#### 구성 요소

- 프로필 사진
- 이름
- 직함
- 핵심 소개 문구
- CTA 버튼 (다른 페이지로 이동)

#### 표시 문구

Kim Jang Hwan

IT Project Manager  
Smart Factory Consultant

35 Years of Experience in MES, ERP and Enterprise Transformation.

#### CTA

- View Projects → `/projects`
- Contact Me → `/contact`

#### 부가 요소 (선택)

- Expertise / About 페이지로 이동하는 간략한 요약 카드 2~3개

---

### PAGE 2. EXPERTISE (`/expertise`)

"무엇을 잘하는지"를 보여준다.

#### 전문 영역

- MES
- ERP
- EAI Integration
- PM / PMO
- Smart Factory
- Digital Transformation

#### 표현 방식

- 아이콘과 키워드 중심의 **6개 카드** (Bootstrap Grid / Card)
- 각 카드 클릭 시 해당 영역에 대한 1~2문장 설명 표시 (선택)

#### 예시

MES  
Manufacturing Execution Systems

ERP  
Enterprise Process Innovation

PM/PMO  
Large Scale Project Leadership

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

- 프로젝트별 Card 또는 Accordion
- Contact 페이지 CTA 포함 (프로젝트 문의 유도)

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
- Count-up Animation 적용 (Client Component)
- 짧은 경력 요약 문단 1개 추가

---

### PAGE 5. CONTACT (`/contact`)

"어떻게 연락할 수 있는지"를 안내한다.

#### 메시지

Let's Build Better Manufacturing Together.

#### 연락처

Email  
[jwkim@k-loadrunner.com](mailto:jwkim@k-loadrunner.com)

GitHub

LinkedIn

#### CTA

- Send Email (mailto 링크 또는 Button)

#### 표현 방식

- 연락처 정보 + 간단한 안내 문구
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
- 최소한의 애니메이션
- 카드 수 최소화
- **페이지 네비게이션 중심 UX** (원페이지 스크롤 대신 메뉴·URL 기반 이동)
- Bootstrap 컴포넌트 우선 사용 (Navbar, Container, Card, Button, Grid)

---

## 6. 기술 스택

| 항목              | 기술                         |
| --------------- | -------------------------- |
| Framework       | Next.js (App Router)       |
| Language        | TypeScript                 |
| UI Library      | React Bootstrap            |
| Styling         | Bootstrap 5                  |
| Animation       | CSS / Client Component (선택) |
| Icons           | Bootstrap Icons (권장)       |
| Deployment      | Vercel                     |
| Version Control | GitHub                     |

### Next.js 적용 원칙

- **App Router** 기반 파일 시스템 라우팅 사용
- 정적 콘텐츠 페이지는 Server Component 우선
- Count-up, Navbar Collapse 등 인터랙션은 Client Component (`"use client"`)로 분리
- `next/link`로 페이지 간 이동
- `next/image`로 프로필·로고 이미지 최적화
- 페이지별 `metadata` (title, description) 설정 — 값은 `lib/site-config.ts`의 `pageMetadata` 참조
- Navbar 메뉴 항목은 `lib/site-config.ts`의 `navItems` 참조

---

## 7. 폴더 구조

```
website-nextjs/
├─ app/
│  ├─ layout.tsx              # 공통 레이아웃 (Navbar, Footer, Bootstrap CSS)
│  ├─ page.tsx                # HOME (/)
│  ├─ globals.css
│  ├─ expertise/
│  │  └─ page.tsx             # /expertise
│  ├─ projects/
│  │  └─ page.tsx             # /projects
│  ├─ about/
│  │  └─ page.tsx             # /about
│  └─ contact/
│     └─ page.tsx             # /contact
│
├─ components/
│  ├─ layout/
│  │  ├─ SiteNavbar.tsx       # 공통 네비게이션 (Client Component)
│  │  ├─ SiteFooter.tsx       # 공통 푸터
│  │  └─ PageSection.tsx      # 서브 페이지 공통 레이아웃 (제목 + container)
│  ├─ home/
│  │  └─ HeroSection.tsx
│  ├─ expertise/
│  │  └─ ExpertiseGrid.tsx
│  ├─ projects/
│  │  └─ ProjectList.tsx
│  ├─ about/
│  │  └─ StatsCounter.tsx     # Count-up (Client Component)
│  └─ contact/
│     └─ ContactInfo.tsx
│
├─ data/
│  ├─ projects.ts             # 프로젝트 데이터
│  ├─ expertise.ts            # 전문 영역 데이터
│  └─ stats.ts                # 경력 수치 데이터
│
├─ lib/
│  └─ site-config.ts          # 사이트명, navItems, pageMetadata
│
├─ public/
│  └─ images/                 # 프로필 사진 등 정적 이미지
│
├─ prd.md
├─ package.json
└─ next.config.ts
```

### 공유 파일 역할

| 파일 | 역할 |
| --- | --- |
| `lib/site-config.ts` | `siteConfig`(사이트명·태그라인), `navItems`(글로벌 메뉴), `pageMetadata`(페이지별 SEO) |
| `components/layout/PageSection.tsx` | Expertise / Projects / About / Contact 페이지의 `<h1>` + `.container` 레이아웃 통일 |
| `components/layout/SiteNavbar.tsx` | `navItems` 기반 Navbar, `usePathname`으로 active 메뉴 표시 |
| `components/layout/SiteFooter.tsx` | `navItems` 기반 푸터 링크, `siteConfig` 기반 copyright |

---

## 8. 네비게이션 및 사용자 흐름

### 글로벌 메뉴

```
Home | Expertise | Projects | About | Contact
```

### 사용자 흐름 (멀티페이지)

```
Home (/)
  ├─→ Expertise (/expertise)
  ├─→ Projects (/projects)
  ├─→ About (/about)
  └─→ Contact (/contact)
```

- 홈 CTA "View Projects" → `/projects`
- 홈 CTA "Contact Me" → `/contact`
- 각 페이지 하단 또는 Navbar에서 다른 페이지로 자유롭게 이동

### SEO / 메타데이터 (페이지별)

`app/layout.tsx`의 `title.template`과 `lib/site-config.ts`의 `pageMetadata`를 함께 사용한다.

| URL | title (예시) | description (예시) |
| --- | --- | --- |
| `/` | Kim Jang Hwan \| IT PM & Smart Factory Consultant | 35년+ 제조IT 경험의 MES·ERP·스마트팩토리 전문가 |
| `/expertise` | Expertise \| Kim Jang Hwan | MES, ERP, EAI, PMO, Smart Factory 전문 영역 |
| `/projects` | Projects \| Kim Jang Hwan | 대표 프로젝트 및 수행 성과 |
| `/about` | About \| Kim Jang Hwan | 35년+ 경력, 50+ 프로젝트 수행 실적 |
| `/contact` | Contact \| Kim Jang Hwan | 프로젝트 문의 및 연락처 |

- Home: `pageMetadata.home.title`을 absolute title로 사용
- 서브 페이지: `pageMetadata.*.title`(짧은 제목) + layout template(`%s | Kim Jang Hwan`) 조합

---

## 9. 성공 기준

방문자가 **홈 및 관련 페이지**를 본 후 다음과 같이 인식하면 성공이다.

> "이 사람은 제조IT 분야의 경험이 풍부하며, 우리 회사의 스마트팩토리 및 시스템 구축 프로젝트를 맡길 수 있는 검증된 전문가다."

### 기술적 성공 기준

- 5개 URL 모두 정상 라우팅 및 Navbar active 표시
- Mobile / Desktop 반응형 레이아웃
- Lighthouse Performance 90+ (목표)
- Vercel 배포 후 모든 페이지 접근 가능

---

## 10. 마이그레이션 메모 (React/Vite 원페이지 → Next.js 멀티페이지)

| 구분 | 기존 (React/Vite) | 변경 (Next.js) |
| --- | --- | --- |
| 라우팅 | 단일 App, 섹션 앵커 스크롤 | App Router, 페이지별 URL |
| 컴포넌트 | `src/components/*.jsx` | `components/` + `app/*/page.tsx` |
| 스타일 | Tailwind CSS | Bootstrap 5 + React Bootstrap |
| 빌드 | Vite | Next.js (Turbopack) |
| 배포 | Vercel | Vercel (동일) |
| 데이터 | `src/data/projects.js` | `data/*.ts` |
| 설정 | — | `lib/site-config.ts` (메뉴·SEO·사이트명) |

---

## 한 줄 컨셉

> Less Information. More Trust.

필요한 정보만으로 전문성을 증명하는 임원급 포트폴리오 — **페이지별로, 명확하게.**
