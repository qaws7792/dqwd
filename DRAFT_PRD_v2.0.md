# DRAFT — Product Requirements Document v2.0

**작성일:** 2026-03-31  
**버전:** 2.0  
**상태:** DRAFT  
**대상:** Private-First Thinking Partner 전략 반영

---

## 목차

1. [문서 개요](#1-문서-개요)
2. [제품 재정의](#2-제품-재정의)
3. [제품 원칙](#3-제품-원칙)
4. [사용자 페르소나](#4-사용자-페르소나)
5. [정보 아키텍처](#5-정보-아키텍처)
6. [기능 요구사항 (EARS 표기법)](#6-기능-요구사항-ears-표기법)
7. [사용자 스토리 (Gherkin)](#7-사용자-스토리-gherkin)
8. [화면 설계](#8-화면-설계)
9. [실행 우선순위](#9-실행-우선순위)

---

## 1. 문서 개요

### 1.1 목적

본 PRD는 DRAFT를 기존의 소셜 글쓰기 제품에서 벗어나, **시간이 지날수록 사용자의 생각을 기억하고 연결하는 사고 파트너**로 재정의한 요구사항 문서다.

이 문서는 DRAFT_PRD_v1.0의 공개 피드 중심 구조를 대체하며, DRAFT_전략재검토_v1.0의 방향을 제품 수준의 요구사항으로 구체화한다.

### 1.2 범위

- 모바일 앱 (iOS / Android)
- 웹 앱 (반응형)
- 관리자/큐레이터 대시보드 (웹 전용)

### 1.3 이번 버전의 핵심 변화

- 공개가 기본인 구조를 폐기하고, 모든 글을 Archive에 비공개 저장하는 구조로 전환한다.
- Discover 피드와 Trending 중심 경험을 축소하고, Today → Archive → 과거 연결의 성장 루프를 핵심으로 삼는다.
- 반응 버튼 기반 소셜 메커니즘을 제거하고, 공개 글에 대한 반응은 반드시 텍스트 응답(Echo)으로만 가능하게 한다.
- 제품의 핵심 가치를 즉시 노출이 아닌 시간 축 위의 자기 발견, 관점 변화, 사고 지형 형성에 둔다.

### 1.4 표기법 규칙

**EARS (Easy Approach to Requirements Syntax) 유형:**

| 태그 | 유형 | 패턴 |
| --- | --- | --- |
| `[UB]` | Ubiquitous | `시스템은 [동작]해야 한다` |
| `[EV]` | Event-driven | `[트리거] 시, 시스템은 [동작]해야 한다` |
| `[UN]` | Unwanted behavior | `[조건]인 경우, 시스템은 [동작]해야 한다` |
| `[ST]` | State-driven | `[상태]인 동안, 시스템은 [동작]해야 한다` |
| `[OP]` | Optional | `[기능이 활성화된 경우], 시스템은 [동작]해야 한다` |

**요구사항 ID 체계:** `DRAFT-[모듈코드]-[번호]`  
예: `DRAFT-AUTH-001`, `DRAFT-TEMP-004`

---

## 2. 제품 재정의

### 2.1 제품 비전

> "시간이 지날수록 당신의 생각을 기억하는 사고 파트너"

### 2.2 해결하려는 문제

Z세대는 생각이 생겼을 때 두 가지 선택지 사이에 놓여 있다.

- 아무것도 쓰지 않고 흘려보낸다.
- AI에게 질문해 정리된 답을 즉시 받아본다.

둘 다 자신의 생각이 자라는 과정을 축적하지 못한다. DRAFT는 이 틈에서, **생각을 빠르게 기록하되 시간이 지나며 더 깊게 다시 만나게 해주는 제품**이 되어야 한다.

### 2.3 핵심 가치 제안

- **Private-First Writing:** 모든 글은 기본적으로 나만의 Archive에 저장된다.
- **Temporal Intelligence:** 오늘 쓰는 생각과 과거의 생각이 자동으로 연결된다.
- **Self Discovery:** 과거와 현재를 비교하며 자기 관점의 변화를 발견한다.
- **Selective Commons:** 공유는 핵심 루프가 아니라 선택적 확장 기능이다.
- **Compounding Value:** 쓸수록 더 가치가 커지는 구조를 제품의 중심에 둔다.

### 2.4 핵심 루프

#### v1.0 루프

```text
오늘의 주제 → 글 작성 → 공개 → 피드 반응 → 재방문
```

#### v2.0 루프

```text
오늘의 Spark → 글 작성 → 내 Archive 저장 → 과거 글과 연결 → 관점 변화 확인 → 재방문
```

### 2.5 성공 지표

**North Star Metric**  
월간 활성 사용자 중 최근 30일 내 8개 이상 비공개 엔트리를 작성하고, 2회 이상 과거 엔트리를 다시 연 사용자의 비율

#### 핵심 선행 지표

- Today 진입 대비 비공개 저장 완료율
- 저장 후 7일 내 과거 글 재열람율
- Self-Echo 생성 비율
- Contrast View 사용 비율
- Time Capsule 재오픈율
- 24시간 이후 Commons 공유 전환율

### 2.6 비범위 항목

- 실시간 인기 피드
- 좋아요/공감 버튼 경쟁 구조
- 팔로워 수 기반 성장 메커니즘
- AI가 사용자를 대신해 글을 작성하는 기능
- 생산성 툴식 지식 그래프나 문서 위계 관리

---

## 3. 제품 원칙

### 3.1 Private First

사용자가 글을 쓰는 순간 가장 먼저 느껴야 하는 것은 노출이 아니라 안전함이다. 공유는 항상 늦고 명시적이어야 한다.

### 3.2 Time Compounds Value

오늘 쓴 글은 오늘보다 내일, 내년이 더 가치 있어야 한다. 제품은 과거 기록의 재발견을 설계해야 한다.

### 3.3 Writing Is the Response

누군가의 생각에 반응하는 가장 작은 단위는 버튼이 아니라 텍스트다. 공감조차 글로 남겨야 한다.

### 3.4 Append, Don’t Perform

완성도를 위한 수정 경쟁보다 생각의 누적을 우선한다. 원문은 남기고, 새로운 생각은 덧붙인다.

### 3.5 Insight Over Metrics

숫자는 흥분을 만들지만 변화는 설명하지 않는다. DRAFT는 랭킹과 점수 대신 맥락과 변화의 언어를 제공해야 한다.

### 3.6 Taste Through Restraint

과한 게이미피케이션과 밝은 생산성 앱 문법을 피한다. 여백, 서체, 속도, 색상 자체가 제품 철학을 드러내야 한다.

---

## 4. 사용자 페르소나

### P1. 수아 (21세, 대학생)

- **배경:** 생각이 생기면 메모 앱보다 ChatGPT에 먼저 질문한다.
- **목표:** 남의 답이 아니라 내 생각을 먼저 붙잡고 싶다.
- **불안:** 쓰는 순간 평가받을까 봐 시작을 미룬다.
- **DRAFT에서 원하는 것:** 누구에게도 보이지 않는 상태에서 생각을 빠르게 남기고, 나중에 다시 읽으며 달라진 점을 발견하는 경험

### P2. 도윤 (19세, 재수생)

- **배경:** 긴 글에는 부담을 느끼지만 문장 단위로는 자주 생각한다.
- **목표:** 거창하지 않게 하루 한 번은 생각을 남기고 싶다.
- **불안:** 분량 기준과 완성도 기준이 보이면 손이 멈춘다.
- **DRAFT에서 원하는 것:** 글자 수를 의식하지 않고 쓸 수 있는 조용한 화면, 최소한의 인터랙션, 나중에 다시 보게 만드는 장치

### P3. 해린 (28세, 브랜드 에디터)

- **배경:** 브런치와 노션을 쓰지만, 초고와 완성본 사이 어딘가에 머무는 생각이 많다.
- **목표:** 발표용 글이 아니라 아직 미완성인 생각의 흐름을 쌓고 싶다.
- **불안:** 공개 플랫폼에서는 날것의 문장을 남기기 어렵다.
- **DRAFT에서 원하는 것:** 초고를 수정하지 않고 이어 붙이며 생각이 자라는 기록, 1년치 사고 지형

### P4. 큐레이터/운영자 (내부 사용자)

- **역할:** Spark 주제 큐레이션, Commons 공유글 검토, 신고 처리, 제품 인사이트 모니터링
- **중요 제약:** 유저의 비공개 Archive는 원칙적으로 열람할 수 없어야 함

---

## 5. 정보 아키텍처

### 5.1 앱 전체 구조

```text
DRAFT 앱
├── 온보딩 플로우 (비로그인)
│   ├── 스플래시 화면
│   ├── 온보딩 1: Private-First 소개
│   ├── 온보딩 2: 오늘의 Spark 미리보기
│   ├── 온보딩 3: 미래의 나와 다시 만나는 경험 소개
│   └── 회원가입 / 로그인
│
├── 메인 탭 (로그인 후)
│   ├── [탭 1] Today
│   │   ├── 오늘의 Spark 카드
│   │   ├── 글쓰기 에디터
│   │   ├── AI Nudge
│   │   └── 저장 완료 화면
│   │
│   ├── [탭 2] Archive
│   │   ├── 내 글 타임라인
│   │   ├── 초안 섹션
│   │   ├── Self-Echo 스레드
│   │   ├── Time Capsule
│   │   └── 글 상세
│   │
│   ├── [탭 3] Atlas
│   │   ├── Temporal Intelligence 카드 모음
│   │   ├── Contrast View
│   │   ├── 주간/월간/연간 리캡
│   │   ├── Thought Topology
│   │   └── Writing Fingerprint
│   │
│   ├── [탭 4] Commons
│   │   ├── 공유 가능한 글 선택
│   │   ├── 큐레이션된 공개 글 탐색
│   │   ├── Echo 응답 작성
│   │   └── Resonance 요약
│   │
│   └── [탭 5] Me
│       ├── 프로필
│       ├── 설정
│       ├── 알림 센터
│       ├── 데이터 내보내기
│       └── 계정 관리
│
└── 관리자 대시보드 (웹 전용)
    ├── Spark 주제 관리
    ├── Commons 신고 검토
    ├── 큐레이션 관리
    └── 리텐션/재방문 지표 대시보드
```

### 5.2 핵심 사용자 플로우

**신규 유저 첫 경험 플로우**  
스플래시 → 온보딩 → 회원가입 → Today Spark → 비공개 저장 → Archive에서 첫 기록 확인 → 미래 재방문 약속 설정

**일일 사용 플로우**  
앱 오픈 → Today → 글쓰기 → 비공개 저장 → 관련 과거 글 제안 확인 → Contrast View 또는 Archive 이동

**장기 가치 플로우**  
Archive 축적 → Time Capsule 알림 → 과거 글 재열람 → Self-Echo 추가 → Atlas에서 사고 지형 확인

**선택적 공유 플로우**  
Archive에서 24시간 지난 글 선택 → Commons 공유 → 다른 사용자가 Echo로 응답 → 7일 후 Resonance 요약 수신

### 5.3 핵심 도메인 객체

| 객체 | 설명 |
| --- | --- |
| `Spark` | 하루의 사고 촉발 질문 |
| `Entry` | Today 또는 자유 작성으로 생성된 기본 기록. 기본값은 비공개 |
| `Draft` | 제출 전 임시 저장 상태의 글 |
| `SelfEchoThread` | 하나의 Entry에 시간차를 두고 이어붙인 개인 생각 스레드 |
| `TemporalLink` | 현재 글과 과거 글 사이의 관련성 연결 |
| `InsightSnapshot` | 주간/월간/연간 리캡, Thought Topology, Writing Fingerprint 결과 |
| `CommonsPost` | 24시간이 지난 후 공개 공유된 글 |
| `EchoResponse` | CommonsPost에 대한 텍스트 기반 응답 |
| `TimeCapsule` | 미래 날짜에 다시 읽도록 예약한 리마인더 |

---

## 6. 기능 요구사항 (EARS 표기법)

### 6.1 인증 & 온보딩 (AUTH)

**DRAFT-AUTH-001** `[UB]`  
시스템은 이메일, 애플 로그인, 구글 로그인 세 가지 가입 방식을 제공해야 한다.

**DRAFT-AUTH-002** `[UB]`  
시스템은 첫 온보딩에서 "기본값은 비공개"라는 핵심 원칙을 명확히 설명해야 한다.

**DRAFT-AUTH-003** `[UB]`  
시스템은 신규 유저가 공개용 닉네임을 설정하지 않아도 첫 비공개 글쓰기를 시작할 수 있어야 한다.

**DRAFT-AUTH-004** `[EV]`  
유저가 Commons 공유를 처음 시도할 때, 시스템은 익명 공유 또는 공개용 펜네임 설정 중 하나를 선택하게 해야 한다.

**DRAFT-AUTH-005** `[UB]`  
시스템은 온보딩을 최대 3단계로 제한해야 하며 각 단계에서 진행 상태를 표시해야 한다.

**DRAFT-AUTH-006** `[EV]`  
온보딩 완료 시, 시스템은 즉시 Today의 Spark 화면으로 전환하여 첫 비공개 글쓰기를 유도해야 한다.

**DRAFT-AUTH-007** `[UB]`  
시스템은 푸시 알림 권한 요청을 첫 글 작성 완료 이후에만 표시해야 한다.

**DRAFT-AUTH-008** `[UB]`  
시스템은 로그인 상태를 최소 90일간 유지해야 한다.

**DRAFT-AUTH-009** `[EV]`  
회원 탈퇴 요청 시, 시스템은 글 데이터 내보내기 옵션을 먼저 제공해야 한다.

**DRAFT-AUTH-010** `[EV]`  
회원 탈퇴 후 30일이 경과한 경우, 시스템은 개인 글 원문과 파생 인사이트 데이터를 모두 영구 삭제해야 한다.

### 6.2 오늘의 Spark (SPARK)

**DRAFT-SPARK-001** `[UB]`  
시스템은 매일 오전 9시(유저 시간대 기준)에 새로운 Spark를 Today 탭에 공개해야 한다.

**DRAFT-SPARK-002** `[UB]`  
시스템은 Spark를 감각형, 의견형, 회상형 세 유형으로 분류하고 균형 있게 순환 배치해야 한다.

**DRAFT-SPARK-003** `[UB]`  
시스템은 하루에 하나의 대표 Spark를 제공해야 하며, 지난 Spark에 대한 응답도 Archive 경로에서 가능해야 한다.

**DRAFT-SPARK-004** `[ST]`  
유저가 오늘의 Spark에 아직 응답하지 않은 동안, 시스템은 다른 사용자의 공개 글을 Today 화면에 노출하지 않아야 한다.

**DRAFT-SPARK-005** `[EV]`  
유저가 오늘의 Spark에 응답 완료한 경우, 시스템은 피드가 아니라 Archive 저장 완료 상태를 우선 보여줘야 한다.

**DRAFT-SPARK-006** `[UB]`  
시스템은 Spark 주제와 함께 선택적 힌트 1개를 제공해야 하며, 힌트는 기본 접힘 상태로 유지해야 한다.

**DRAFT-SPARK-007** `[OP]`  
과거 Spark 열람 기능이 활성화된 경우, 시스템은 최근 30일 Spark를 달력 또는 리스트 형태로 제공해야 한다.

**DRAFT-SPARK-008** `[UN]`  
예약된 Spark가 7일치 미만인 경우, 시스템은 관리자에게 경고를 발송해야 한다.

### 6.3 글쓰기 에디터 (EDITOR)

**DRAFT-EDITOR-001** `[UB]`  
시스템은 전체 화면 에디터를 기본값으로 제공해야 하며, Spark 주제만 상단에 고정 표시해야 한다.

**DRAFT-EDITOR-002** `[UB]`  
시스템은 10초마다 작성 중인 내용을 로컬과 서버에 자동 저장해야 한다.

**DRAFT-EDITOR-003** `[EV]`  
앱이 비활성화되거나 종료될 때, 시스템은 현재 초안을 즉시 저장해야 한다.

**DRAFT-EDITOR-004** `[EV]`  
앱 재실행 시 미완성 초안이 있는 경우, 시스템은 해당 초안을 자동 복원해야 한다.

**DRAFT-EDITOR-005** `[UB]`  
시스템은 최소 입력 조건을 50자로 유지해야 한다.

**DRAFT-EDITOR-006** `[UB]`  
시스템은 에디터에서 실시간 글자 수 숫자를 표시하지 않아야 하며, 최소 입력 충족 여부는 저장 버튼 활성화 상태로만 전달해야 한다.

**DRAFT-EDITOR-007** `[UB]`  
시스템은 글자 수 상한선을 두지 않아야 한다.

**DRAFT-EDITOR-008** `[EV]`  
유저가 저장을 완료할 때, 시스템은 해당 글을 Archive에 비공개 Entry로 저장해야 한다.

**DRAFT-EDITOR-009** `[UB]`  
시스템은 저장 완료 후 원본 Entry의 수정 기능을 제공하지 않아야 한다.

**DRAFT-EDITOR-010** `[EV]`  
유저가 저장 완료한 글을 다시 발전시키려는 경우, 시스템은 수정 대신 Self-Echo 추가 경로를 제공해야 한다.

**DRAFT-EDITOR-011** `[EV]`  
유저가 30초 이상 타이핑하지 않는 경우, 시스템은 AI Nudge를 하단 패널로 활성화해야 한다.

**DRAFT-EDITOR-012** `[UB]`  
시스템은 AI Nudge가 소크라테스식 질문만 제공하도록 해야 하며, 직접 문장을 대신 작성해서는 안 된다.

**DRAFT-EDITOR-013** `[UN]`  
에디터에 200자 이상 작성된 경우, 시스템은 AI Nudge를 자동 활성화하지 않아야 한다.

**DRAFT-EDITOR-014** `[EV]`  
에디터 이탈 시 50자 이상 작성된 내용이 존재하는 경우, 시스템은 초안 저장, 삭제, 계속 쓰기 옵션을 제공해야 한다.

**DRAFT-EDITOR-015** `[EV]`  
유저의 Archive에 관련 기록이 충분히 존재하는 경우, 시스템은 에디터 하단 또는 측면에 관련 과거 글 카드를 조용하게 제안할 수 있어야 한다.

**DRAFT-EDITOR-016** `[UB]`  
시스템은 에디터에서 조회수, 반응 수, 실시간 응답자 수와 같은 퍼포먼스 지표를 표시하지 않아야 한다.

### 6.4 Archive & Self-Echo (ARCHIVE)

**DRAFT-ARCHIVE-001** `[UB]`  
시스템은 Archive 탭에서 모든 Entry를 날짜순으로 보여줘야 한다.

**DRAFT-ARCHIVE-002** `[UB]`  
시스템은 초안을 별도의 "초안" 섹션에서 분리 관리해야 한다.

**DRAFT-ARCHIVE-003** `[UB]`  
시스템은 모든 Entry의 기본 공개 상태를 비공개로 설정해야 한다.

**DRAFT-ARCHIVE-004** `[EV]`  
유저가 특정 Entry를 "계속 생각하는 중"으로 표시할 때, 시스템은 해당 Entry에 Self-Echo를 추가할 수 있는 스레드 구조를 생성해야 한다.

**DRAFT-ARCHIVE-005** `[UB]`  
시스템은 원본 Entry와 Self-Echo들을 시간순 타임라인으로 표시해야 한다.

**DRAFT-ARCHIVE-006** `[UB]`  
시스템은 Entry를 삭제할 수 있어야 하며, 삭제된 Entry와 연결된 Self-Echo 및 파생 인사이트를 함께 정리해야 한다.

**DRAFT-ARCHIVE-007** `[UB]`  
시스템은 Entry별로 Time Capsule 날짜를 설정할 수 있어야 한다.

**DRAFT-ARCHIVE-008** `[EV]`  
Time Capsule 날짜가 도래하면, 시스템은 해당 Entry를 다시 읽고 새 생각을 덧붙일 수 있도록 진입 경로를 제공해야 한다.

**DRAFT-ARCHIVE-009** `[UB]`  
시스템은 Archive에서 Spark, 날짜, 키워드 기준으로 기록을 검색할 수 있어야 한다.

**DRAFT-ARCHIVE-010** `[UB]`  
시스템은 모든 유저에게 Archive 전체를 Markdown, PDF, 텍스트 형식으로 내보내기할 수 있는 기능을 제공해야 한다.

### 6.5 시간 지능 & 비교 뷰 (TEMP)

**DRAFT-TEMP-001** `[UB]`  
시스템은 현재 작성 중이거나 열람 중인 Entry와 관련된 과거 Entry를 찾아 연결해야 한다.

**DRAFT-TEMP-002** `[UB]`  
시스템은 관련 과거 글을 제안할 때, "비슷한 주제", "반복된 표현", "같은 감정 결"과 같은 연결 이유를 함께 제시해야 한다.

**DRAFT-TEMP-003** `[UB]`  
시스템은 과거 Entry의 내용을 현재 에디터에 자동 삽입하거나 자동 확장해서는 안 된다.

**DRAFT-TEMP-004** `[EV]`  
유저가 관련 과거 글 카드를 탭할 때, 시스템은 현재 글과 과거 글을 나란히 보는 Contrast View를 제공해야 한다.

**DRAFT-TEMP-005** `[UB]`  
시스템은 Contrast View에서 시간 간격, 핵심 표현 차이, 반복된 단어를 맥락 정보로 표시해야 한다.

**DRAFT-TEMP-006** `[UN]`  
관련 기록이 충분하지 않은 경우, 시스템은 억지 추천을 표시하지 않아야 한다.

**DRAFT-TEMP-007** `[EV]`  
유저가 특정 추천을 숨길 때, 시스템은 해당 세션 동안 같은 추천을 반복 노출하지 않아야 한다.

**DRAFT-TEMP-008** `[EV]`  
Time Capsule로 다시 열린 Entry가 있는 경우, 시스템은 해당 Entry와 현재의 새 기록을 즉시 Contrast View로 연결할 수 있어야 한다.

### 6.6 인사이트 & 사고 지형 (INSIGHT)

**DRAFT-INSIGHT-001** `[UB]`  
시스템은 주간 리캡, 월간 리캡, 연간 리캡을 자동 생성해야 한다.

**DRAFT-INSIGHT-002** `[UB]`  
시스템은 리캡에서 작성 수보다 자주 떠오른 주제, 반복된 표현, 다시 읽은 기록 수를 우선적으로 보여줘야 한다.

**DRAFT-INSIGHT-003** `[EV]`  
유저의 누적 Entry가 30개 이상일 때, 시스템은 Thought Topology를 활성화해야 한다.

**DRAFT-INSIGHT-004** `[UB]`  
시스템은 Thought Topology를 생산성 그래프가 아니라 감각적 주제 군집 시각화로 제공해야 한다.

**DRAFT-INSIGHT-005** `[EV]`  
유저가 특정 주제 군집을 탭할 때, 시스템은 관련 Entry 목록과 대표 문장을 보여줘야 한다.

**DRAFT-INSIGHT-006** `[EV]`  
유저의 사용 기간이 60일 이상이고 누적 Entry가 20개 이상인 경우, 시스템은 Writing Fingerprint를 제공해야 한다.

**DRAFT-INSIGHT-007** `[UB]`  
시스템은 Writing Fingerprint를 점수나 우열 비교가 아닌 서술형 자기 이해 문장으로 제공해야 한다.

**DRAFT-INSIGHT-008** `[UB]`  
시스템은 Thought Topology와 Writing Fingerprint를 본인에게만 비공개로 제공해야 한다.

### 6.7 Commons & Echo (COMMONS)

**DRAFT-COMMONS-001** `[UB]`  
시스템은 Commons를 선택적 공유 공간으로 제공해야 하며, 핵심 탭 동선보다 한 단계 뒤에 위치시켜야 한다.

**DRAFT-COMMONS-002** `[UB]`  
시스템은 작성 직후 공유를 허용하지 않아야 하며, Entry 작성 후 최소 24시간이 지난 뒤에만 Commons 공유를 허용해야 한다.

**DRAFT-COMMONS-003** `[EV]`  
유저가 Archive에서 공유를 선택할 때, 시스템은 익명 공유 또는 펜네임 공유 중 하나를 선택하게 해야 한다.

**DRAFT-COMMONS-004** `[UB]`  
시스템은 Commons에서 좋아요, 조회수, 팔로워 수, 실시간 랭킹을 표시하지 않아야 한다.

**DRAFT-COMMONS-005** `[UB]`  
시스템은 공개 글에 대한 반응 수단으로 텍스트 기반 Echo만 허용해야 한다.

**DRAFT-COMMONS-006** `[UB]`  
시스템은 Echo 작성 시 최소 20자 이상의 텍스트 입력을 요구해야 한다.

**DRAFT-COMMONS-007** `[EV]`  
유저가 Commons 글에 Echo를 작성해 제출할 때, 시스템은 해당 내용을 응답자의 Archive에도 개인 기록으로 저장해야 한다.

**DRAFT-COMMONS-008** `[UB]`  
시스템은 Commons 탐색 방식을 실시간 피드가 아니라 Spark별, 주제별, 큐레이션별 탐색 구조로 제공해야 한다.

**DRAFT-COMMONS-009** `[EV]`  
공개 글이 게시된 후 7일이 경과할 때, 시스템은 Echo 수와 연결 깊이를 기반으로 Resonance 요약을 생성해야 한다.

**DRAFT-COMMONS-010** `[UB]`  
시스템은 Resonance를 실시간 경쟁 요소가 아니라 사후 요약 정보로만 보여줘야 한다.

**DRAFT-COMMONS-011** `[UN]`  
Quiet Mode가 활성화된 경우, 시스템은 Commons 알림과 추천 노출을 중단해야 한다.

**DRAFT-COMMONS-012** `[EV]`  
유저가 Commons 글을 신고할 때, 시스템은 해당 글을 즉시 개인 탐색 화면에서 숨기고 신고 사유를 접수해야 한다.

### 6.8 알림 (NOTIF)

**DRAFT-NOTIF-001** `[UB]`  
시스템은 Spark 알림, Time Capsule 알림, Echo 알림, Resonance 요약 알림 네 가지를 제공해야 한다.

**DRAFT-NOTIF-002** `[EV]`  
매일 오전 9시, 시스템은 허용된 유저에게 오늘의 Spark 공개 알림을 발송해야 한다.

**DRAFT-NOTIF-003** `[EV]`  
Time Capsule 날짜가 도래할 때, 시스템은 "과거의 당신이 기다리고 있어요" 형식의 알림을 발송해야 한다.

**DRAFT-NOTIF-004** `[EV]`  
Commons에 공유한 글이 Echo를 받을 때, 시스템은 즉시 건별 알림이 아니라 일 단위 묶음 요약으로 전달해야 한다.

**DRAFT-NOTIF-005** `[EV]`  
Resonance 요약이 생성될 때, 시스템은 게시 후 7일 시점에 1회만 알림을 발송해야 한다.

**DRAFT-NOTIF-006** `[UN]`  
유저가 수면 방해 방지 시간을 설정한 경우, 시스템은 해당 시간대에 모든 푸시 알림을 지연 발송해야 한다.

### 6.9 설정 & 계정 (SETTINGS)

**DRAFT-SETTINGS-001** `[UB]`  
시스템은 설정에서 Quiet Mode를 제공해야 하며, 기본 단위는 7일이어야 한다.

**DRAFT-SETTINGS-002** `[UB]`  
시스템은 설정에서 AI Nudge 대기 시간을 조정할 수 있어야 한다.

**DRAFT-SETTINGS-003** `[UB]`  
시스템은 설정에서 Commons 공유 시 기본 공개 방식(익명/펜네임)을 선택할 수 있어야 한다.

**DRAFT-SETTINGS-004** `[UB]`  
시스템은 설정에서 알림 유형별 토글과 수면 방해 방지 시간을 제공해야 한다.

**DRAFT-SETTINGS-005** `[UB]`  
시스템은 설정에서 전체 데이터 내보내기와 계정 삭제를 별도로 제공해야 한다.

**DRAFT-SETTINGS-006** `[UB]`  
시스템은 설정에서 AI가 어떤 데이터로 Temporal Intelligence와 Insight를 생성하는지 투명하게 안내해야 한다.

### 6.10 관리자 대시보드 (ADMIN)

**DRAFT-ADMIN-001** `[UB]`  
시스템은 큐레이터가 최소 14일치 Spark를 사전 등록할 수 있는 대시보드를 제공해야 한다.

**DRAFT-ADMIN-002** `[UB]`  
시스템은 관리자 대시보드에서 Commons 신고 검토 기능을 제공해야 한다.

**DRAFT-ADMIN-003** `[UB]`  
시스템은 관리자에게 공개 Commons 데이터 기반의 지표만 제공해야 하며, 비공개 Archive를 탐색할 수 없어야 한다.

**DRAFT-ADMIN-004** `[UB]`  
시스템은 관리자 대시보드에서 핵심 지표를 DAU보다 비공개 저장률, 재열람률, Self-Echo 비율 중심으로 제공해야 한다.

**DRAFT-ADMIN-005** `[EV]`  
신고된 Commons 글이 삭제될 때, 시스템은 작성자와 해당 Echo 작성자에게 조치 결과를 안내해야 한다.

### 6.11 비기능 요구사항 (NFR)

**DRAFT-NFR-001** `[UB]`  
시스템은 Today 및 Archive 첫 로드를 2초 이내에 완료해야 한다. (보통 네트워크 기준)

**DRAFT-NFR-002** `[UB]`  
시스템은 자동 저장이 타이핑 성능에 영향을 주지 않도록 비동기 처리해야 한다.

**DRAFT-NFR-003** `[ST]`  
오프라인 상태인 동안, 시스템은 초안을 로컬에 저장하고 온라인 복귀 시 자동 동기화해야 한다.

**DRAFT-NFR-004** `[UB]`  
시스템은 사용자 원문, Self-Echo, Insight 데이터를 전송 및 저장 구간 모두에서 암호화해야 한다.

**DRAFT-NFR-005** `[UB]`  
시스템은 AI Nudge, Temporal Intelligence, Insight 생성 과정에서 사용자 원문을 외부 학습 데이터로 사용해서는 안 된다.

**DRAFT-NFR-006** `[UB]`  
시스템은 Temporal Intelligence 추천에 대해 최소 1개의 설명 가능한 근거를 제공해야 한다.

**DRAFT-NFR-007** `[UB]`  
시스템은 모든 인터랙티브 요소에 대해 VoiceOver와 TalkBack 접근성 레이블을 제공해야 한다.

**DRAFT-NFR-008** `[UB]`  
시스템은 기기 Large Text 설정에서도 레이아웃이 무너지지 않아야 한다.

**DRAFT-NFR-009** `[UB]`  
시스템은 사용자 데이터 다운로드 요청을 30일 이내에 처리해야 한다.

---

## 7. 사용자 스토리 (Gherkin)

### 7.1 Private-First 온보딩

```gherkin
Feature: Private-First 온보딩

  Scenario: 공개용 닉네임 없이 첫 글 쓰기 시작
    Given 비로그인 상태의 신규 유저가 앱을 처음 실행한다
    When 유저가 회원가입을 완료한다
    Then 시스템은 공개용 닉네임을 강제하지 않는다
    And Today의 Spark 화면으로 즉시 이동시킨다

  Scenario: 첫 글 작성 후에만 알림 권한 요청
    Given 유저가 온보딩을 끝내고 첫 비공개 글을 저장했다
    When 저장 완료 화면이 표시된다
    Then 시스템은 그 시점에만 Spark 알림 권한 요청을 보여준다
```

### 7.2 Today와 글쓰기 에디터

```gherkin
Feature: Today 작성 경험

  Background:
    Given 로그인된 유저가 Today 탭을 열었다
    And 오늘의 Spark가 공개되어 있다

  Scenario: 글자 수 숫자 없이 저장 가능 여부만 노출
    When 유저가 에디터에 텍스트를 입력한다
    And 아직 50자를 채우지 못했다
    Then 저장 버튼은 비활성화 상태다
    And 화면 어디에도 실시간 글자 수 숫자는 표시되지 않는다

  Scenario: 비공개 저장이 기본값인 제출
    Given 유저가 최소 입력 조건을 충족했다
    When 저장 버튼을 탭한다
    Then 글은 Archive에 비공개 Entry로 저장된다
    And 공개 여부를 묻는 화면은 나타나지 않는다

  Scenario: 저장 후 수정 대신 이어쓰기 제안
    Given 유저가 오늘 글을 저장 완료했다
    When Archive에서 해당 글을 다시 연다
    Then 수정하기 버튼은 보이지 않는다
    And 대신 "계속 생각하기" 버튼이 표시된다
```

### 7.3 시간 지능과 Contrast View

```gherkin
Feature: 과거와 현재 연결

  Scenario: 관련 과거 글 자동 제안
    Given 유저의 Archive에 유사한 주제의 과거 글이 있다
    And 유저가 새로운 글을 작성 중이다
    When 시스템이 관련성을 감지한다
    Then 에디터 하단에 "4개월 전에 비슷한 생각을 했어요" 카드가 표시된다
    And 카드에는 연결 이유가 함께 표시된다

  Scenario: Contrast View로 관점 변화 확인
    Given 유저가 관련 과거 글 카드를 탭한다
    When Contrast View가 열린다
    Then 현재 글과 과거 글이 나란히 표시된다
    And 시간 차이와 반복 표현 정보가 함께 표시된다
```

### 7.4 Archive와 Self-Echo

```gherkin
Feature: Self-Echo 누적

  Scenario: 과거 글에 새 생각 덧붙이기
    Given 유저가 Archive에서 특정 글을 열었다
    When "계속 생각하는 중"을 선택한다
    And 새로운 문장을 작성해 저장한다
    Then 시스템은 원본 글 아래에 새로운 Self-Echo 노드를 추가한다
    And 원본은 수정되지 않는다

  Scenario: Time Capsule로 다시 만나기
    Given 유저가 글에 3개월 후 다시 읽기 Time Capsule을 설정했다
    When 3개월이 경과한다
    Then 시스템은 해당 글을 다시 읽도록 알림을 발송한다
    And 알림 진입 시 Contrast View 또는 Self-Echo 작성 화면으로 이동할 수 있다
```

### 7.5 Commons와 Echo 응답

```gherkin
Feature: 선택적 공유와 텍스트 기반 반응

  Scenario: 작성 직후에는 공유 불가
    Given 유저가 오늘 글을 방금 저장했다
    When Archive에서 공유 버튼을 확인한다
    Then Commons 공유 버튼은 비활성화 상태다
    And "24시간 후 공유할 수 있어요" 안내가 표시된다

  Scenario: 24시간 후 Commons 공유
    Given 특정 Entry가 저장된 지 24시간이 지났다
    When 유저가 공유를 선택한다
    Then 시스템은 익명 공유와 펜네임 공유 중 하나를 선택하게 한다
    And 공유 완료 후 해당 글은 Commons 탐색 화면에 게시된다

  Scenario: 버튼 반응 없이 Echo로만 응답
    Given 유저가 Commons에서 다른 사람의 글을 읽고 있다
    When 글 하단 액션을 확인한다
    Then 좋아요, 조회수, 팔로우 버튼은 표시되지 않는다
    And "이 글에 답하기" Echo 버튼만 표시된다

  Scenario: Echo 제출 시 내 Archive에도 저장
    Given 유저가 Commons 글에 20자 이상의 Echo를 작성했다
    When Echo를 제출한다
    Then 해당 Echo는 공개 응답으로 연결된다
    And 동일한 내용이 내 Archive에도 개인 기록으로 저장된다

  Scenario: Resonance는 7일 후에만 요약 제공
    Given 유저가 Commons에 공유한 글이 있다
    And 여러 사용자가 Echo를 남겼다
    When 게시 후 7일이 경과한다
    Then 시스템은 Resonance 요약을 1회 생성한다
    And 실시간 인기 순위는 제공하지 않는다
```

### 7.6 인사이트와 Quiet Mode

```gherkin
Feature: 인사이트와 조용한 모드

  Scenario: 30개 글 이후 Thought Topology 활성화
    Given 유저가 30개 이상의 Entry를 보유하고 있다
    When Atlas 탭을 연다
    Then Thought Topology가 표시된다
    And 주제 군집을 탭하면 관련 글 목록이 열린다

  Scenario: Writing Fingerprint는 서술형으로 제공
    Given 유저가 60일 이상 사용했고 20개 이상의 Entry를 작성했다
    When Atlas 탭의 Writing Fingerprint를 연다
    Then 시스템은 점수 대신 서술형 문장으로 글쓰기 특성을 설명한다

  Scenario: Quiet Mode 활성화 시 Commons 차단
    Given 유저가 설정에서 7일 Quiet Mode를 켰다
    When 앱을 다시 탐색한다
    Then Commons 알림과 추천은 표시되지 않는다
    And Today, Archive, Atlas 중심 동선만 유지된다
```

---

## 8. 화면 설계

> 모든 화면은 모바일 375px 기준으로 설계하며, 웹에서는 중앙 고정 컨테이너(max-width: 560px)를 사용한다.  
> v2.0의 화면 언어는 생산성 앱보다 독립 문예지에 가까워야 한다.

### 8.1 비주얼 시스템

#### 컬러 방향

| 토큰 | 값 | 용도 |
| --- | --- | --- |
| `--color-paper` | #F3EDE4 | 기본 배경 |
| `--color-ink` | #1F1A17 | 본문 텍스트 |
| `--color-clay` | #B56A4B | 강조, CTA |
| `--color-moss` | #6C765A | 보조 강조 |
| `--color-fog` | #D8CEC2 | 경계선, 비활성 |
| `--color-soot` | #6D625A | 보조 텍스트 |
| `--color-night-paper` | #191512 | 다크 배경 |

#### 타이포그래피 방향

- 에디터 본문: Literary Serif 계열
- UI 라벨: 절제된 Sans 계열
- 숫자와 지표 강조 최소화
- 긴 줄 간격과 여백 사용

#### 모션 방향

- 빠른 탄성 애니메이션 지양
- 카드 전환은 종이를 넘기는 듯한 느린 페이드와 슬라이드 사용
- 저장, 회고, 재방문 순간에만 의미 있는 모션 부여

### 8.2 핵심 화면 목록

#### Screen 01: 스플래시 & 온보딩

**목적:** DRAFT가 공개 피드가 아니라 나를 위한 사고 도구임을 첫 화면에서 이해시킨다.

```text
[배경: paper 질감]

[중앙]
  DRAFT
  시간이 지나도 남는 생각

[온보딩 카드 1]
  "기본값은 비공개"

[온보딩 카드 2]
  "오늘의 생각은 나중의 나와 다시 만나요"

[하단 CTA]
  시작하기
```

#### Screen 02: Today 화면

**목적:** Spark를 제시하고 즉시 쓰게 한다. 다른 사람의 존재감은 느껴지지 않아야 한다.

```text
[상단 헤더]
  Today

[중앙 Spark 카드]
  오늘의 Spark
  "요즘 자꾸 돌아가게 되는 생각 하나"
  [힌트 보기]

[하단 CTA]
  지금 쓰기
```

#### Screen 03: 글쓰기 에디터

**목적:** 퍼포먼스를 차단하고 생각에만 집중하게 한다.

```text
[상단]
  X         Spark 한 줄 요약        저장

[본문 입력 영역]
  넓은 여백
  serif 본문
  실시간 글자 수 미표시

[하단]
  B  I   Nudge
```

#### Screen 04: 에디터 내 Temporal Card

**목적:** 과거와의 연결을 방해 없이 제안한다.

```text
[본문 아래 카드]
  4개월 전에 비슷한 생각을 했어요
  이유: 같은 단어 "망설임"이 반복됐어요
  [나란히 보기]
  [지금은 닫기]
```

#### Screen 05: 저장 완료 화면

**목적:** 공개 대신 축적의 감각을 전달한다.

```text
[중앙 메시지]
  저장됐어요
  이 글은 지금 당신의 Archive에 있어요

[액션]
  Archive 보기
  Time Capsule 설정하기
```

#### Screen 06: Archive 메인

**목적:** 시간 순서의 개인 기록 창고를 보여준다.

```text
[상단]
  Archive

[섹션]
  초안
  이번 주
  지난달

[Entry 카드]
  Spark 주제
  글 앞 2줄
  비공개 배지
  Self-Echo N개
```

#### Screen 07: Self-Echo 스레드

**목적:** 수정 대신 누적의 구조를 보여준다.

```text
[상단]
  계속 생각하는 중

[타임라인]
  2026-03-31 원문
  2026-04-18 Self-Echo
  2026-06-02 Self-Echo

[하단 CTA]
  새 생각 덧붙이기
```

#### Screen 08: Contrast View

**목적:** 관점 변화를 한눈에 읽게 한다.

```text
[좌측 카드]
  4개월 전의 글

[우측 카드]
  오늘의 글

[하단 메타]
  반복된 표현
  달라진 관점
  시간 간격
```

#### Screen 09: Atlas

**목적:** 개인 사고 지형과 리캡을 보여준다.

```text
[상단]
  Atlas

[주간 리캡 카드]
  이번 주 자주 돌아간 주제

[Thought Topology]
  감각적 군집 시각화

[Writing Fingerprint]
  "당신은 구체적 장면에서 추상으로 이동하는 경향이 있어요"
```

#### Screen 10: Commons 공유 선택

**목적:** 공유가 핵심이 아니라 예외적 선택임을 유지한다.

```text
[Entry 상세 하단]
  이 글을 Commons에 공유할까요?
  24시간이 지나 생각이 가라앉은 뒤 선택하는 공개예요

  ○ 익명
  ○ 펜네임

  [공유하기]
```

#### Screen 11: Commons 글 상세

**목적:** 버튼 반응 없이 생각으로만 연결한다.

```text
[상단]
  Commons

[본문]
  공개된 글 전체

[하단]
  이 글에 답하기

[Echo 목록]
  텍스트 응답 카드만 노출
  좋아요/조회수/팔로워 없음
```

#### Screen 12: Settings - Quiet Mode

**목적:** 소셜 레이어를 의식적으로 끌 수 있게 한다.

```text
[설정 리스트]
  Quiet Mode [7일 켜기]
  Spark 알림
  Time Capsule 알림
  Commons 기본 공개 방식
  데이터 내보내기
```

### 8.3 관리자 대시보드 방향

- Spark 예약과 품질 관리가 최우선이다.
- 운영 지표는 공개글 소비량보다 비공개 저장률과 재방문률 중심이어야 한다.
- 비공개 Archive 원문을 운영자가 브라우징할 수 있어서는 안 된다.

---

## 9. 실행 우선순위

### 9.1 MVP 이전에 반드시 바꿔야 할 것

1. 모든 글의 기본값을 비공개 Archive 저장으로 전환
2. 에디터 실시간 글자 수 제거
3. 저장 후 수정 기능 제거, Self-Echo 구조 도입
4. Today 저장 완료 후 피드가 아니라 Archive 중심 완료 화면 제공
5. Commons 공유 24시간 대기 규칙 도입

### 9.2 0~3개월

1. Today, Editor, Archive의 Private-First 루프 구현
2. Time Capsule v1 구현
3. Commons 최소 버전 구현
4. Echo 텍스트 반응 구조 구현

### 9.3 3~6개월

1. Temporal Intelligence v1 구현
2. Contrast View v1 구현
3. 주간/월간 리캡 구현
4. Resonance 요약 도입

### 9.4 6~12개월

1. Thought Topology 구현
2. Writing Fingerprint 구현
3. Atlas 고도화
4. Quiet Mode 정교화

### 9.5 최종 요약

v2.0에서 DRAFT의 핵심은 더 이상 "쓰고 공개하고 반응받는 서비스"가 아니다. 핵심은 **쓰고 남기고, 시간이 지난 뒤 다시 만나며, 생각의 변화가 축적되는 서비스**다. Commons는 존재할 수 있지만 중심이 아니며, 제품의 본질은 Archive와 시간 지능 위에서 완성된다.

---

*DRAFT PRD v2.0 — 2026-03-31*  
*전략 기준 문서: DRAFT 전략 재검토 v1.0*  
*총 요구사항: 98개 (EARS) · 사용자 스토리: 17개 시나리오 (Gherkin)*
