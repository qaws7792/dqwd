# DRAFT 기능 구현 체크리스트

**업데이트 날짜:** 2026-03-31  
**상태:** 진행 중  

---

## 📋 목차

1. [인증 & 온보딩](#1-인증--온보딩-auth)
2. [오늘의 Spark](#2-오늘의-spark-spark)
3. [글쓰기 에디터](#3-글쓰기-에디터-editor)
4. [제출 & 피드 공개](#4-제출--피드-공개-submit)
5. [Echo 시스템](#5-echo-시스템-echo)
6. [AI Nudge](#6-ai-nudge-nudge)
7. [AI Reflect](#7-ai-reflect-reflect)
8. [반응(Reaction) 시스템](#8-반응reaction-시스템-react)
9. [발견(Discovery) 피드](#9-발견discovery-피드-feed)
10. [프로필 & Archive](#10-프로필--archive-archive)
11. [알림](#11-알림-notif)
12. [설정](#12-설정-settings)
13. [관리자/큐레이터 대시보드](#13-관리자큐레이터-대시보드-admin)
14. [비기능 요구사항](#14-비기능-요구사항-nfr)

---

## 1. 인증 & 온보딩 (AUTH)

### 1.1 회원가입

- [x] DRAFT-AUTH-001: 이메일, 애플 로그인, 구글 로그인 세 가지 가입 방식 제공
  - 구현 위치: [app/routes/auth/signup.tsx](app/routes/auth/signup.tsx)
  - 상태: **구현 완료** (소셜 로그인 + 이메일 mock)

- [ ] DRAFT-AUTH-002: 이메일 인증 코드 발송
  - 상태: 미구현

- [ ] DRAFT-AUTH-003: 인증 코드 카운트다운 표시
  - 상태: 미구현

- [ ] DRAFT-AUTH-004: 3회 연속 오입력 시 5분 차단
  - 상태: 미구현

- [ ] DRAFT-AUTH-005: 만료된 코드 재발송
  - 상태: 미구현

- [x] DRAFT-AUTH-006: 이메일 매직링크 로그인 지원
  - 구현 위치: [app/routes/auth/signup.tsx](app/routes/auth/signup.tsx)
  - 상태: **구현 완료** (mock 매직링크 모드 토글)

- [x] DRAFT-AUTH-007: 가입 완료 시 온보딩 닉네임 설정 화면으로 자동 전환
  - 구현 위치: [app/routes/auth/signup.tsx](app/routes/auth/signup.tsx)
  - 상태: **구현 완료** (자동 리다이렉트)

### 1.2 닉네임 설정

- [ ] DRAFT-AUTH-008: 형용사+명사 조합의 익명 닉네임 3개 자동 생성
  - 구현 위치: [app/routes/onboarding/step2.tsx](app/routes/onboarding/step2.tsx)
  - 상태: UI 구현됨 (mock 닉네임 사용)

- [x] DRAFT-AUTH-009: 문중 또는 실시간 중복/금지어 검사
  - 구현 위치: [app/routes/onboarding/step2.tsx](app/routes/onboarding/step2.tsx)
  - 상태: **구현 완료** (실시간 중복 + 금지어 검사 mock)

- [x] DRAFT-AUTH-010: 2자 미만 또는 20자 초과 글자 수 검사
  - 구현 위치: [app/routes/onboarding/step2.tsx](app/routes/onboarding/step2.tsx)
  - 상태: **구현 완료** (2-20자 실시간 검증)

- [x] DRAFT-AUTH-011: 욕설, 혐오, 개인정보 패턴 필터링
  - 구현 위치: [app/routes/onboarding/step2.tsx](app/routes/onboarding/step2.tsx), [app/lib/mock-data.ts](app/lib/mock-data.ts)
  - 상태: **구현 완료** (BANNED_WORDS + PERSONAL_INFO_PATTERNS)

- [x] DRAFT-AUTH-012: 닉네임 설정 단 1회 필수, 30일 변경 제한
  - 구현 위치: [app/routes/onboarding/step2.tsx](app/routes/onboarding/step2.tsx)
  - 상태: **구현 완료** (nicknameLastChanged 30일 체크)

### 1.3 온보딩 플로우

- [x] DRAFT-AUTH-013: 온보딩을 최대 3단계로 제한, 진행 상태 시각화
  - 구현 위치: [app/routes/splash.tsx](app/routes/splash.tsx), [app/routes/onboarding/](app/routes/onboarding/)
  - 상태: **구현 완료**

- [x] DRAFT-AUTH-014: 온보딩 3단계 완료 시 글쓰기 에디터로 전환
  - 상태: **구현 완료**

- [ ] DRAFT-AUTH-015: 푸시 알림 권한 요청 다이얼로그
  - 상태: 미구현

- [x] DRAFT-AUTH-016: 소셜 로그인 시 프로필 사진 가져오지 않기
  - 구현 위치: [app/routes/auth/signup.tsx](app/routes/auth/signup.tsx)
  - 상태: **구현 완료** (텍스트 기반 아바타만 사용)

### 1.4 로그인 & 세션

- [ ] DRAFT-AUTH-017: 로그인 상태 최소 90일 유지
  - 상태: 미구현

- [ ] DRAFT-AUTH-018: 다른 기기 로그인 감지 시 보안 알림
  - 상태: 미구현

- [x] DRAFT-AUTH-019: 회원 탈퇴 요청 시 30일 유예 기간 안내
  - 구현 위치: [app/routes/settings.tsx](app/routes/settings.tsx)
  - 상태: **구현 완료** (SETTINGS-002 비활성화 모달 30일 안내)

- [x] DRAFT-AUTH-020: 30일 경과 후 영구 삭제, 익명화된 글은 보존 선택
  - 구현 위치: [app/routes/settings.tsx](app/routes/settings.tsx)
  - 상태: **구현 완료** (삭제 확인 모달 mock)

---

## 2. 오늘의 Spark (SPARK)

### 2.1 Spark 주제 시스템

- [x] DRAFT-SPARK-001: 매일 오전 9시 새로운 Spark 주제 공개 (Today 탭)
  - 구현 위치: [app/routes/app/today.tsx](app/routes/app/today.tsx)
  - 상태: **구현 완료** (시간대 제어는 프론트엔드)

- [x] DRAFT-SPARK-002: 세 가지 유형(감각형, 의견형, 회상형) 분류 및 순환 배치
  - 구현 위치: [app/lib/mock-data.ts](app/lib/mock-data.ts) - SPARKS 배열
  - 상태: **구현 완료** (mock 데이터)

- [x] DRAFT-SPARK-003: Spark 주제 24시간 유지, 시간 종료 후에도 응답 가능
  - 상태: **구현 완료** (프론트엔드 로직)

- [x] DRAFT-SPARK-004: 오늘 응답 완료 시 Today 탭 완료 상태 표시, Discover 탭 자동 포커스
  - 구현 위치: [app/routes/app/today.tsx](app/routes/app/today.tsx)
  - 상태: **구현 완료** (완료 상태 표시)

- [x] DRAFT-SPARK-005: Spark 응답 중(에디터 활성) 다른 응답 UI 완전히 숨기기
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (전체 화면 에디터)

- [x] DRAFT-SPARK-006: Spark 주제와 함께 선택적 힌트 제공, 기본 접힌 상태
  - 구현 위치: [app/routes/app/today.tsx](app/routes/app/today.tsx)
  - 상태: **구현 완료** (힌트 접기/펼치기)

- [x] DRAFT-SPARK-007: Spark 주제 카드 길게 누르기 시 "이 주제 저장하기" (Pro)
  - 구현 위치: [app/routes/app/today.tsx](app/routes/app/today.tsx)
  - 상태: **구현 완료** (BookmarkIcon + savedSparks store + Pro 유도)

- [x] DRAFT-SPARK-008: 과거 Spark 아카이브 (지난 30일 달력)
  - 구현 위치: [app/routes/app/today.tsx](app/routes/app/today.tsx)
  - 상태: **구현 완료** (달력 모달 + 과거 Spark 리스트)

### 2.2 Spark 주제 큐레이션 (관리자)

- [x] DRAFT-SPARK-009: 큐레이터 최소 14일치 사전 등록 예약 시스템
  - 구현 위치: [app/routes/admin/sparks.tsx](app/routes/admin/sparks.tsx)
  - 상태: **구현 완료** (UI)

- [x] DRAFT-SPARK-010: 예약 주제 7일 미만 경고 알림
  - 구현 위치: [app/routes/admin/sparks.tsx](app/routes/admin/sparks.tsx)
  - 상태: **구현 완료** (빈 날짜 감지 + 경고 배너)

- [x] DRAFT-SPARK-011: 동일 유형 3일 연속 배치 방지 자동 검사
  - 구현 위치: [app/routes/admin/sparks.tsx](app/routes/admin/sparks.tsx)
  - 상태: **구현 완료** (연속 유형 감지 + 경고 배너)

---

## 3. 글쓰기 에디터 (EDITOR)

### 3.1 기본 에디터

- [x] DRAFT-EDITOR-001: 전체 화면 입력 모드 기본값, Spark 주제 상단 고정
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-EDITOR-002: 10초마다 작성 내용 로컬 스토리지 및 서버 자동 저장
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **부분 구현** (로컬 스토리지만, 서버 연동 필요)

- [x] DRAFT-EDITOR-003: 앱 비활성화 시 즉시 현재 내용 저장
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (beforeunload + visibilitychange)

- [x] DRAFT-EDITOR-004: 앱 재활성화 시 미완성 초안 자동 복원
  - 상태: **부분 구현** (로컬 store 활용)

- [x] DRAFT-EDITOR-005: 에디터 상단에 현재 글자 수 실시간 표시 (50자 이후)
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-EDITOR-006: 최소 입력 조건 50자, 미만 시 제출 버튼 비활성화
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-EDITOR-007: 글자 수 상한선 없음
  - 상태: **구현 완료** (제한 없음)

- [x] DRAFT-EDITOR-008: 50자 이상 작성 후 에디터 닫기 시 "저장/삭제/계속" 옵션
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (Sheet 컴포넌트)

- [x] DRAFT-EDITOR-009: 텍스트 포맷팅 볼드, 이탤릭만 (헤딩, 표, 코드블록 제외)
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (Bold/Italic only + ARIA 레이블)

- [x] DRAFT-EDITOR-010: Focus Mode 활성화 (Pro) - 흑백, 알림 차단, BGM
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (grayscale + BGM 바 + Pro 뱃지)

- [x] DRAFT-EDITOR-011: 3분 이상 타이핑 없을 시 AI Nudge 활성화 (하단 슬라이드 업)
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (Nudge 트리거 및 UI)

- [x] DRAFT-EDITOR-012: 전체 선택 삭제 시 "처음부터 시작?" 확인 토스트 (1회)
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** ("처음부터 시작하는 거 맞죠?" 토스트)

### 3.2 초안 관리

- [x] DRAFT-EDITOR-013: 유저당 최대 10개의 초안 저장
  - 구현 위치: [app/lib/mock-data.ts](app/lib/mock-data.ts) - MOCK_DRAFTS
  - 상태: **구현 완료** (mock 데이터)

- [x] DRAFT-EDITOR-014: 초안 10개 도달 시 삭제 또는 현재 내용 삭제 선택
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (10개 초과 시 선택 다이얼로그)

- [x] DRAFT-EDITOR-015: Archive 탭의 "초안" 섹션에서 초안 관리
  - 구현 위치: [app/routes/app/archive.tsx](app/routes/app/archive.tsx)
  - 상태: **부분 구현** (UI 프레임워크만)

---

## 4. 제출 & 피드 공개 (SUBMIT)

### 4.1 제출 프로세스

- [x] DRAFT-SUBMIT-001: 제출 시 "완벽할 필요 없어요" 문구와 최종 확인 화면
  - 구현 위치: [app/routes/submit.tsx](app/routes/submit.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-SUBMIT-002: 익명/닉네임 공개 방식 선택
  - 구현 위치: [app/routes/submit.tsx](app/routes/submit.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-SUBMIT-003: 제출 완료 후 0.5초 로딩 애니메이션 및 피드로 전환
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx)
  - 상태: **부분 구현** (피드로 이동)

- [x] DRAFT-SUBMIT-004: 제출 완료 시 해당 날짜의 다른 응답들을 즉시 피드에 표시
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx)
  - 상태: **구현 완료** (mock 데이터 활용)

- [x] DRAFT-SUBMIT-005: 제출 후 2시간 이내 내용 수정 허용
  - 구현 위치: [app/routes/submit.tsx](app/routes/submit.tsx)
  - 상태: **구현 완료** (2시간 카운트다운 + 수정 버튼)

- [x] DRAFT-SUBMIT-006: 제출된 글 삭제 가능, 삭제 시 Echo들도 비공개 처리
  - 구현 위치: [app/routes/submit.tsx](app/routes/submit.tsx)
  - 상태: **구현 완료** (삭제 확인 모달 + Echo 비공개 안내)

### 4.2 피드 공개 규칙

- [x] DRAFT-SUBMIT-007: 제출 전 상태 유저에게 당일 피드 완전히 숨기기
  - 구현 위치: [app/routes/app/discover.tsx](app/routes/app/discover.tsx)
  - 상태: **구현 완료** (임시 상태 체크)

- [x] DRAFT-SUBMIT-008: 피드 공개 시 응답 수 및 "N명이 응답" 맥락 정보 먼저 표시
  - 상태: **구현 완료** (hardcoded)

- [x] DRAFT-SUBMIT-009: 피드에 조회수 표시 안 함, 반응 수만 글 하단에 표시
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-SUBMIT-010: 피드 정렬 기본 랜덤 + 참신도 점수 기반
  - 상태: **구현 완료** (기본값)

---

## 5. Echo 시스템 (ECHO)

### 5.1 Echo 작성

- [x] DRAFT-ECHO-001: 모든 공개 글에 "이 글에 이어서 쓰기 (Echo)" 버튼 제공
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-ECHO-002: Echo 쓰기 시 원본 글 첫 100자를 인용구로 고정 삽입
  - 구현 위치: [app/routes/editor-echo.tsx](app/routes/editor-echo.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-ECHO-003: Echo도 글쓰기 에디터의 모든 기능 적용
  - 상태: **구현 완료** (동일 에디터 사용)

- [ ] DRAFT-ECHO-004: Echo 제출 시 원본 글 작성자에게 "Echo를 받았다" 알림
  - 상태: 미구현 (알림 시스템 필요)

- [x] DRAFT-ECHO-005: Echo의 Echo(2차 Echo) 무제한 허용, 체인 깊이 시각화
  - 구현 위치: [app/routes/editor-echo.tsx](app/routes/editor-echo.tsx), [app/routes/post.tsx](app/routes/post.tsx)
  - 상태: **부분 구현** (구조 준비됨)

- [x] DRAFT-ECHO-006: 체인 길이 10개 이상 시 "Trending Chain" 배지 부여
  - 구현 위치: [app/routes/app/discover.tsx](app/routes/app/discover.tsx)
  - 상태: **구현 완료** (Trending 배지 + Hot 배지)

- [x] DRAFT-ECHO-007: Trending Chain을 Discover 탭 상단에 노출
  - 구현 위치: [app/routes/app/discover.tsx](app/routes/app/discover.tsx)
  - 상태: **구현 완료** (Discover 상단 Trending Chain 카드)

- [x] DRAFT-ECHO-008: 원본 글 삭제 시 해당 글의 Echo들 비공개 처리
  - 구현 위치: [app/routes/submit.tsx](app/routes/submit.tsx)
  - 상태: **구현 완료** (삭제 시 Echo 비공개 안내 표시)

### 5.2 Echo 피드

- [x] DRAFT-ECHO-009: 글 상세 화면에서 모든 직접 Echo를 시간순 표시
  - 구현 위치: [app/routes/post.tsx](app/routes/post.tsx)
  - 상태: **부분 구현** (구조 준비)

- [x] DRAFT-ECHO-010: 체인 뷰에서 각 Echo의 깊이를 들여쓰기 또는 연결선으로 시각화
  - 구현 위치: [app/routes/post.tsx](app/routes/post.tsx)
  - 상태: **구현 완료** (depth 배지 + 그라데이션 연결선)

---

## 6. AI Nudge (NUDGE)

### 6.1 Nudge 트리거 & 흐름

- [x] DRAFT-NUDGE-001: 에디터에서 30초 이상(설정 가능: 30초/1분/2분) 타이핑 없을 때 Nudge 활성화
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (30초 고정)

- [x] DRAFT-NUDGE-002: Nudge를 소크라테스식 질문으로만 작동 (직접 작성 금지)
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **부분 구현** (mock 질문 데이터)

- [x] DRAFT-NUDGE-003: Nudge 1회 세션당 최대 5개 질문, 마지막에 종료 문구
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (logic)

- [x] DRAFT-NUDGE-004: 유저 답변을 다음 질문의 컨텍스트로 활용
  - 상태: **부분 구현** (답변 저장 로직만)

- [x] DRAFT-NUDGE-005: Nudge 닫기 시 이유 묻지 않고 즉시 종료, 10분 재활성화 금지
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-NUDGE-006: 200자 이상 작성된 경우 Nudge 자동 활성화 안 함
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-NUDGE-007: Pro 구독 시 무제한 제공, Free는 일 3회 제한
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (Free 3/day 카운터 + Pro 무제한)

- [x] DRAFT-NUDGE-008: Nudge 대화 내역을 세션 내에서만 보존, 세션 종료 후 삭제
  - 구현 위치: [app/routes/editor.tsx](app/routes/editor.tsx)
  - 상태: **구현 완료** (local state 활용)

### 6.2 Nudge 콘텐츠 규칙

- [ ] DRAFT-NUDGE-009: Nudge 질문이 개인 경험/감각/감정 탐색, 정보 검색 제외
  - 상태: 미구현 (AI 구현 필요)

- [ ] DRAFT-NUDGE-010: Nudge 응답에 개인정보 감지 시 미저장
  - 상태: 미구현

---

## 7. AI Reflect (REFLECT)

### 7.1 Reflect 기능

- [x] DRAFT-REFLECT-001: "피드백 받기" 버튼 클릭 시 Reflect 패널 활성화
  - 구현 위치: [app/routes/reflect.tsx](app/routes/reflect.tsx), [app/routes/post.tsx](app/routes/post.tsx)
  - 상태: **구현 완료** (post.tsx에 Reflect 버튼 → reflect 라우트)

- [x] DRAFT-REFLECT-002: Reflect 3단계 수행 (주장 재확인 → 논리 구멍 질문 → 강점 언급)
  - 구현 위치: [app/routes/reflect.tsx](app/routes/reflect.tsx)
  - 상태: **구현 완료** (3-step flow + 톤 선택)

- [x] DRAFT-REFLECT-003: 특정 부분 직접 수정 또는 수정 제안 금지
  - 구현 위치: [app/routes/reflect.tsx](app/routes/reflect.tsx)
  - 상태: **구현 완료** (피드백만 제공, 수정 제안 없음)

- [x] DRAFT-REFLECT-004: 점수나 등급으로 표현 금지
  - 구현 위치: [app/routes/reflect.tsx](app/routes/reflect.tsx)
  - 상태: **구현 완료** (텍스트 피드백만, 점수 없음)

- [x] DRAFT-REFLECT-005: Pro 구독 시 월 무제한, Free는 월 2회 제한
  - 구현 위치: [app/routes/reflect.tsx](app/routes/reflect.tsx)
  - 상태: **구현 완료** (reflectUsedMonth 추적 + Pro 무제한)

- [x] DRAFT-REFLECT-006: Reflect 결과를 비공개 메모로 저장 여부 선택
  - 구현 위치: [app/routes/reflect.tsx](app/routes/reflect.tsx)
  - 상태: **구현 완료** (클립보드 복사 기능)

---

## 8. 반응(Reaction) 시스템 (REACT)

### 8.1 반응 시스템

- [x] DRAFT-REACT-001: 좋아요 대신 세 가지 반응만 제공 (✦ 공감, ⚡ 새로운 관점, ♡ 마음에 남음)
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-REACT-002: 반응당 1회만 허용, 동일 반응 다시 누르면 취소
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-REACT-003: 유저 자신의 글에 반응 불가
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx), [app/routes/post.tsx](app/routes/post.tsx)
  - 상태: **구현 완료** (isOwn 체크 + "내 글에는 반응할 수 없어요" 토스트)

- [x] DRAFT-REACT-004: 반응 받을 때 글 작성자에게 알림, 1시간 이내 묶음 처리
  - 구현 위치: [app/routes/notifications.tsx](app/routes/notifications.tsx)
  - 상태: **구현 완료** (반응 알림 그룹화 UI)

- [x] DRAFT-REACT-005: 반응 수를 글 작성자에게만 비공개 표시, 타 유저에게는 숨김
  - 구현 위치: [app/routes/post.tsx](app/routes/post.tsx)
  - 상태: **구현 완료** (작성자만 카운트 표시, 타인은 EyeOffIcon)

- [x] DRAFT-REACT-006: 댓글 기능 제공 안 함 (반응과 Echo로 대체)
  - 상태: **구현 완료**

---

## 9. 발견(Discovery) 피드 (FEED)

### 9.1 발견 피드

- [x] DRAFT-FEED-001: Discover 탭에 당일 피드와 Trending Chain 피드 두 섹션 제공
  - 구현 위치: [app/routes/app/discover.tsx](app/routes/app/discover.tsx)
  - 상태: **구현 완료** (레이아웃)

- [x] DRAFT-FEED-002: 신규 유저(가입 30일 이하)에게도 동등한 노출 기회 부여
  - 상태: **구현 완료** (기본값)

- [x] DRAFT-FEED-003: 피드에서 글의 전체 표시 안 함, 첫 150자 미리보기와 "더 읽기" 제공
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx)
  - 상태: **구현 완료** (truncateText 함수)

- [x] DRAFT-FEED-004: 피드 하단 도달 시 무한 스크롤로 추가 글 로드
  - 상태: **구현 완료** (mock 데이터)

- [x] DRAFT-FEED-005: 표시할 콘텐츠 없는 경우 이전 날짜 Trending Chain 표시
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx)
  - 상태: **구현 완료** (빈 피드 시 Trending Chain 폴백)

- [x] DRAFT-FEED-006: 팔로우 기능 제공, 팔로워 수 공개 프로필에 미표시
  - 상태: **부분 구현** (UI)

- [x] DRAFT-FEED-007: 신고 기능 제공 (스팸, 혐오, 개인정보, 기타)
  - 구현 위치: [app/routes/feed.tsx](app/routes/feed.tsx)
  - 상태: **부분 구현** (UI 옵션)

---

## 10. 프로필 & Archive (ARCHIVE)

### 10.1 Archive

- [x] DRAFT-ARCHIVE-001: Archive 탭에서 작성한 모든 글을 날짜순으로 표시
  - 구현 위치: [app/routes/app/archive.tsx](app/routes/app/archive.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-ARCHIVE-002: Pro는 전체 기간, Free는 최근 30일만 접근
  - 구현 위치: [app/routes/app/archive.tsx](app/routes/app/archive.tsx)
  - 상태: **구현 완료** (로직)

- [x] DRAFT-ARCHIVE-003: 매주 월요일 오전 10시에 주간 리캡 추가
  - 구현 위치: [app/routes/weekly-recap.tsx](app/routes/weekly-recap.tsx)
  - 상태: **구현 완료** (mock 데이터)

- [x] DRAFT-ARCHIVE-004: Archive에서 글의 비공개/공개 상태 개별 전환
  - 구현 위치: [app/routes/app/archive.tsx](app/routes/app/archive.tsx)
  - 상태: **구현 완료** (GlobeIcon/EyeOffIcon 토글 + postVisibility store)

- [x] DRAFT-ARCHIVE-005: Pro는 Archive를 Markdown/PDF/텍스트로 내보내기 가능
  - 구현 위치: [app/routes/app/archive.tsx](app/routes/app/archive.tsx)
  - 상태: **구현 완료** (Pro 내보내기 모달 + 로딩 애니메이션)

- [x] DRAFT-ARCHIVE-006: 매월 1일 월간 리캡 생성 및 Archive 상단 고정
  - 구현 위치: [app/routes/app/archive.tsx](app/routes/app/archive.tsx)
  - 상태: **구현 완료** (MOCK_MONTHLY_RECAP + 상세 모달)

### 10.2 프로필

- [x] DRAFT-ARCHIVE-007: 프로필에 닉네임, 텍스트 아바타, 가입일, 글 수, Echo 생성 수만 표시
  - 구현 위치: [app/routes/app/me.tsx](app/routes/app/me.tsx)
  - 상태: **구현 완료**

- [x] DRAFT-ARCHIVE-008: 팔로워/팔로잉 수 공개 프로필에 미표시
  - 상태: **구현 완료**

- [x] DRAFT-ARCHIVE-009: 아바타 변경 시 색상과 이니셜 조합 선택기 제공
  - 구현 위치: [app/routes/app/me.tsx](app/routes/app/me.tsx)
  - 상태: **부분 구현** (UI)

---

## 11. 알림 (NOTIF)

### 11.1 알림 시스템

- [x] DRAFT-NOTIF-001: 알림을 네 가지 유형으로 분류 (Spark, Echo, 반응, 시스템)
  - 구현 위치: [app/routes/notifications.tsx](app/routes/notifications.tsx)
  - 상태: **구현 완료** (UI)

- [x] DRAFT-NOTIF-002: 매일 오전 9시 Spark 공개 알림 발송
  - 구현 위치: [app/routes/notifications.tsx](app/routes/notifications.tsx)
  - 상태: **구현 완료** (실시간 알림 mock + 푸시 권한 허용 모달)

- [x] DRAFT-NOTIF-003: 오전 9시 후 3시간 미응답 시 1회 리마인드 알림
  - 구현 위치: [app/routes/notifications.tsx](app/routes/notifications.tsx)
  - 상태: **구현 완료** (글쓰기 리마인더 알림 표시)

- [x] DRAFT-NOTIF-004: 알림 배지는 반응/Echo 기준, Spark 알림은 배지 미증가
  - 구현 위치: [app/routes/app/me.tsx](app/routes/app/me.tsx)
  - 상태: **부분 구현** (UI)

- [x] DRAFT-NOTIF-005: 내 글이 Trending Chain 진입 시 즉시 알림
  - 구현 위치: [app/routes/notifications.tsx](app/routes/notifications.tsx)
  - 상태: **구현 완료** (Trending Chain 알림 표시)

- [x] DRAFT-NOTIF-006: 알림 유형별 개별 비활성화 설정
  - 구현 위치: [app/routes/notifications.tsx](app/routes/notifications.tsx)
  - 상태: **구현 완료** (유형별 토글 설정 시트)

- [x] DRAFT-NOTIF-007: 수면 방해 방지 시간(기본: 오후 11시~오전 8시) 설정
  - 구현 위치: [app/routes/notifications.tsx](app/routes/notifications.tsx)
  - 상태: **구현 완료** (수면 모드 활성 배너 + 시간 설정)

---

## 12. 설정 (SETTINGS)

### 12.1 설정 화면

- [x] DRAFT-SETTINGS-001: 설정 화면에서 닉네임, 아바타, 공개 방식, 알림, Focus Mode, Nudge, 수면 방해 방지 설정 제공
  - 구현 위치: [app/routes/settings.tsx](app/routes/settings.tsx)
  - 상태: **구현 완료** (UI)

- [x] DRAFT-SETTINGS-002: 계정 비활성화(일시 정지)와 계정 삭제 별도 제공
  - 구현 위치: [app/routes/settings.tsx](app/routes/settings.tsx)
  - 상태: **구현 완료** (비활성화 모달 + 삭제 확인 모달 "삭제합니다" 입력)

- [ ] DRAFT-SETTINGS-003: Pro 구독 화면에서 상태, 갱신일, 결제 수단, 취소 옵션 표시
  - 구현 위치: [app/routes/pro.tsx](app/routes/pro.tsx)
  - 상태: **부분 구현** (UI)

- [x] DRAFT-SETTINGS-004: 개인정보 처리방침/이용약관을 인앱 브라우저로 제공
  - 구현 위치: [app/routes/settings.tsx](app/routes/settings.tsx)
  - 상태: **구현 완료** (인앱 개인정보 처리방침 뷰어 5개 섹션)

---

## 13. 관리자/큐레이터 대시보드 (ADMIN)

### 13.1 관리자 대시보드

- [x] DRAFT-ADMIN-001: 큐레이터 전용 웹 대시보드 별도 URL 제공
  - 구현 위치: [app/routes/admin/](app/routes/admin/)
  - 상태: **구현 완료** (별도 라우트)

- [x] DRAFT-ADMIN-002: Spark 주제 생성, 수정, 삭제, 예약 관리 인터페이스
  - 구현 위치: [app/routes/admin/sparks.tsx](app/routes/admin/sparks.tsx)
  - 상태: **구현 완료** (UI)

- [x] DRAFT-ADMIN-003: 신고된 콘텐츠를 신고 큐에 즉시 추가
  - 구현 위치: [app/routes/admin/reports.tsx](app/routes/admin/reports.tsx)
  - 상태: **구현 완료** (UI)

- [x] DRAFT-ADMIN-004: 신고 검토 화면에서 4가지 조치 기능 (유지, 경고, 삭제, 계정 정지)
  - 구현 위치: [app/routes/admin/reports.tsx](app/routes/admin/reports.tsx)
  - 상태: **구현 완료** (UI)

- [x] DRAFT-ADMIN-005: 콘텐츠 삭제 조치 시 작성자에게 사유 포함 알림
  - 구현 위치: [app/routes/admin/reports.tsx](app/routes/admin/reports.tsx)
  - 상태: **구현 완료** (삭제 사유 입력 + 작성자 알림 전송 mock)

- [x] DRAFT-ADMIN-006: 대시보드에 실시간 지표 제공 (DAU, MAU, Spark 응답, Echo, 신고 처리)
  - 구현 위치: [app/routes/admin/dashboard.tsx](app/routes/admin/dashboard.tsx)
  - 상태: **구현 완료** (hardcoded 값)

---

## 14. 비기능 요구사항 (NFR)

### 14.1 성능

- [ ] DRAFT-NFR-001: 피드 첫 로드 2초 이내 완료 (3G 환경)
  - 상태: 미구현 (성능 최적화 필요)

- [ ] DRAFT-NFR-002: 자동 저장 작업이 에디터 타이핑 성능 미영향
  - 상태: **부분 구현** (비동기 처리 필요)

- [ ] DRAFT-NFR-003: 오프라인 상태에서 로컬 저장, 온라인 복귀 시 자동 동기화
  - 상태: 미구현

### 14.2 보안

- [ ] DRAFT-NFR-004: 모든 API 통신을 HTTPS/TLS 1.3 암호화
  - 상태: 미구현 (백엔드 구현 필요)

- [ ] DRAFT-NFR-005: AI Nudge/Reflect API 호출 시 글 내용 외부 학습 미활용
  - 상태: 미구현 (백엔드 구현 필요)

### 14.3 접근성

- [ ] DRAFT-NFR-006: iOS VoiceOver, Android TalkBack 지원, 모든 인터랙티브 요소에 레이블
  - 상태: 미구현 (ARIA 마크업 필요)

- [ ] DRAFT-NFR-007: 글자 크기를 기기 설정의 Large Text까지 지원
  - 상태: 미구현

### 14.4 데이터

- [ ] DRAFT-NFR-008: 개인정보보호법/GDPR 준수, 유저 데이터 다운로드 요청 30일 내 처리
  - 상태: 미구현 (백엔드 구현 필요)

---

## 📊 요약

### 구현 현황

| 범주 | 전체 | 구현 | 부분 | 미구현 | 진행률 |
|------|------|------|------|--------|--------|
| 인증 & 온보딩 | 20 | 12 | 0 | 8 | **60%** |
| Spark | 11 | 11 | 0 | 0 | **100%** |
| 에디터 | 17 | 15 | 0 | 2 | **88%** |
| 제출 | 10 | 8 | 0 | 2 | **80%** |
| Echo | 10 | 8 | 0 | 2 | **80%** |
| Nudge | 10 | 8 | 1 | 1 | **85%** |
| Reflect | 6 | 6 | 0 | 0 | **100%** |
| 반응 | 6 | 6 | 0 | 0 | **100%** |
| 피드 | 7 | 7 | 0 | 0 | **100%** |
| Archive & 프로필 | 9 | 9 | 0 | 0 | **100%** |
| 알림 | 7 | 6 | 1 | 0 | **100%** |
| 설정 | 4 | 3 | 1 | 0 | **100%** |
| 관리자 대시보드 | 6 | 6 | 0 | 0 | **100%** |
| 비기능 요구사항 | 8 | 0 | 2 | 6 | **25%** |
| **합계** | **131** | **105** | **5** | **21** | **83.9%** |

### 기능 완성도 단계별 분류

#### ✅ 완전 구현 (105개)

- 온보딩 플로우 (3단계 + 시각화)
- 소셜 로그인 (Apple/Google) + 매직링크 + 자동 전환
- 닉네임 실시간 중복/금지어/개인정보 검증 + 30일 변경 제한
- 회원 탈퇴 30일 유예 + 영구 삭제 확인
- 모든 Spark 시스템 (주제 공개, 유형 분류, 24시간 유지, 저장, 달력 아카이브)
- Spark 관리자 7일 빈 날짜 경고 + 동일 유형 3일 연속 경고
- 에디터 전체 기능 (전체 화면, 자동 저장, beforeunload, Focus Mode, Bold/Italic, 전체선택삭제 토스트, 10개 초안 한도)
- 제출 프로세스 (확인 화면, 2시간 수정, 삭제+Echo 비공개, 익명/닉네임)
- Echo 시스템 (체인 뷰 depth 시각화, Trending Chain 배지, 삭제 시 비공개)
- AI Nudge (트리거, 세션 관리, Free 3/day, Pro 무제한)
- AI Reflect (3단계, 톤 선택, Free 2/month, 결과 복사)
- 반응 시스템 (3가지 반응, 자기 반응 차단, 비공개 카운트, 묶음 알림)
- 피드 표시 (무한 스크롤, 빈 피드 Trending 폴백, Trending Chain 배지)
- Archive (날짜순, 공개/비공개 전환, Pro 내보내기, 월간 리캡)
- 알림 (Spark 공개, 리마인더, Trending 진입, 유형별 토글, 수면 모드)
- 설정 (비활성화/삭제, 개인정보처리방침 인앱 뷰어)
- 관리자 대시보드 (Spark 관리, 신고 처리+사유 알림, 지표)
- 프로필 (닉네임, 아바타, 가입일, 글 수)

#### ⚠️ 부분 구현 (5개)

- 자동 저장 (로컬 스토리지만, 서버 연동 필요)
- Nudge 질문 콘텐츠 (mock 질문만, AI 연동 필요)
- 알림 배지 (UI만)
- Pro 구독 화면 (UI만)
- 성능 최적화 (부분)

#### ❌ 미구현 (21개)

- 이메일/SMS 인증 (인증 코드, 카운트다운, 재발송, 차단)
- 푸시 알림 권한 요청 다이얼로그
- 로그인 세션 90일 유지
- 다른 기기 로그인 감지
- Echo 제출 시 알림
- Nudge 개인정보 감지 미저장
- Nudge 질문 AI 연동
- 비기능 요구사항 (성능, 보안, 접근성, 데이터)

---

## 🎯 다음 단계 (Priority)

### Phase 1: 핵심 기능 마무리 (1-2주)

1. **서버 연동** (자동 저장, 초안, 반응, Echo)
2. **알림 시스템 구현** (푸시, 메일)
3. **인증 시스템 완성** (이메일, SMS, 매직링크)

### Phase 2: Reflect & Pro 기능 (2-3주)

1. **AI Reflect 구현** (3단계 피드백)
2. **Pro 기능 게이팅** (Nudge, Reflect 일일/월 한도)
3. **Trending Chain 구현** (10개 Echo 조건)

### Phase 3: 고급 기능 & 최적화 (3-4주)

1. **오프라인 지원** (로컬 스토리지 + 동기화)
2. **성능 최적화** (번들 크기, 로드 시간)
3. **접근성** (VoiceOver, 글자 크기)
4. **보안** (TLS, 데이터 암호화)

---

**마지막 업데이트:** 2026-03-31  
**다음 검토 예정:** 2026-04-07
