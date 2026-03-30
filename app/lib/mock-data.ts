// ============================================================
// DRAFT Platform — Mock Data for Prototype
// ============================================================

export type SparkType = "sensory" | "opinion" | "recall"

export interface Spark {
  id: string
  text: string
  type: SparkType
  hint: string
  date: string
  bgColor: string
}

export interface Post {
  id: string
  sparkId: string
  sparkText: string
  author: string
  avatarColor: string
  anonymous: boolean
  content: string
  reactions: { empathy: number; perspective: number; heart: number }
  echoCount: number
  createdAt: string
  isOwn?: boolean
}

export interface EchoPost extends Post {
  parentId: string
  parentAuthor: string
  parentExcerpt: string
  depth: number
}

export interface Draft {
  id: string
  sparkId: string
  sparkText: string
  content: string
  updatedAt: string
}

export interface Notification {
  id: string
  type: "spark" | "echo" | "reaction" | "system"
  title: string
  message: string
  preview: string
  time: string
  createdAt: string
  read: boolean
  postId?: string
  link?: string
}

export interface WeeklyRecap {
  weekRange: string
  postCount: number
  totalPosts: number
  totalEchoes: number
  totalChars: number
  streak: number
  changePercent: number
  topEchoSentence: string
  topReactions: { empathy: number; perspective: number; heart: number }
  mostReactedPost: { preview: string; reactions: number; echoes: number } | null
  keywords: string[]
  highlight: string
}

// ── Spark Topics ────────────────────────────────────────────

export const SPARKS: Spark[] = [
  {
    id: "spark-today",
    text: "오늘 아침 처음 든 생각은?",
    type: "sensory",
    hint: "지하철에서 들은 노래, 창문으로 들어온 햇빛, 잠깨기 전 마지막 꿈",
    date: "2026-03-31",
    bgColor: "#EEF0FF",
  },
  {
    id: "spark-2",
    text: "요즘 자주 쓰는 단어 하나와 그 이유",
    type: "opinion",
    hint: "카톡이나 인스타에서 습관적으로 쓰는 표현이 있나요?",
    date: "2026-03-30",
    bgColor: "#FFF0F8",
  },
  {
    id: "spark-3",
    text: "어릴 때랑 지금 달라진 것 하나",
    type: "recall",
    hint: "좋아하는 음식, 듣는 음악, 사람 대하는 방식...",
    date: "2026-03-29",
    bgColor: "#FFF8EE",
  },
  {
    id: "spark-4",
    text: "마지막으로 진심으로 웃은 건 언제야?",
    type: "recall",
    hint: "억지 웃음 말고, 진짜 배가 아플 정도로",
    date: "2026-03-28",
    bgColor: "#FFF8EE",
  },
  {
    id: "spark-5",
    text: "지금 이 순간 들리는 소리를 적어봐",
    type: "sensory",
    hint: "에어컨 소리, 키보드 소리, 바깥 차 소리...",
    date: "2026-03-27",
    bgColor: "#EEF0FF",
  },
]

export const SPARK_TYPE_LABELS: Record<SparkType, string> = {
  sensory: "감각형",
  opinion: "의견형",
  recall: "회상형",
}

// ── Nickname Suggestions ────────────────────────────────────

export const NICKNAME_SUGGESTIONS = [
  ["조용한 번개", "파란 아보카도", "느린 토마토"],
  ["밤하늘 고래", "따뜻한 모래", "깊은 호수"],
  ["작은 행성", "빠른 구름", "붉은 여우"],
]

// ── Mock Posts (Feed) ───────────────────────────────────────

export const MOCK_POSTS: Post[] = [
  {
    id: "post-1",
    sparkId: "spark-today",
    sparkText: "오늘 아침 처음 든 생각은?",
    author: "조용한 번개",
    avatarColor: "#7C6FFF",
    anonymous: false,
    content:
      "오늘 아침 눈을 뜨자마자 든 생각은 '아 오늘도 출근해야 하는구나'였다. 근데 현관문을 여는 순간 따뜻한 봄바람이 얼굴을 스쳤다. 갑자기 어릴 때 봄 소풍 가던 날이 떠올랐다. 엄마가 싸준 김밥을 먹으면서 잔디밭에 누워 하늘을 봤던 기억. 그때는 하늘이 정말 높아 보였는데, 요즘은 하늘을 올려볼 일이 별로 없다. 오늘은 점심시간에 잠깐이라도 하늘을 올려다봐야겠다.",
    reactions: { empathy: 24, perspective: 8, heart: 12 },
    echoCount: 3,
    createdAt: "2026-03-31T10:30:00",
  },
  {
    id: "post-2",
    sparkId: "spark-today",
    sparkText: "오늘 아침 처음 든 생각은?",
    author: "익명",
    avatarColor: "#5A5A6A",
    anonymous: true,
    content:
      "알람 소리에 깼는데, 꿈에서 바다에 있었다. 파도 소리가 아직 귀에 남아있는 것 같았다. 이불 속에서 그 감각을 좀 더 붙잡고 싶었다. 매일 아침이 이렇게 시작되면 좋겠다고 생각했다. 현실의 첫 생각이 아니라 꿈의 마지막 장면으로 하루를 여는 것. 그래서 오늘은 일부러 5분 더 누워있었다.",
    reactions: { empathy: 31, perspective: 15, heart: 22 },
    echoCount: 5,
    createdAt: "2026-03-31T09:45:00",
  },
  {
    id: "post-3",
    sparkId: "spark-today",
    sparkText: "오늘 아침 처음 든 생각은?",
    author: "깊은 호수",
    avatarColor: "#3B82F6",
    anonymous: false,
    content:
      "커피를 내리면서 창밖을 봤다. 어제까지 앙상하던 나뭇가지에 초록 점이 하나 보였다. 봄이 오고 있구나. 작년 이맘때 뭘 하고 있었는지 기억이 안 나는 게 좀 서글펐다. 올해는 이런 작은 변화들을 하나씩 기록해두고 싶다. 그래서 여기에 쓴다.",
    reactions: { empathy: 18, perspective: 5, heart: 28 },
    echoCount: 2,
    createdAt: "2026-03-31T11:15:00",
  },
  {
    id: "post-4",
    sparkId: "spark-today",
    sparkText: "오늘 아침 처음 든 생각은?",
    author: "밤하늘 고래",
    avatarColor: "#EC4899",
    anonymous: false,
    content:
      "고양이가 내 얼굴 위에 올라와서 깼다. 첫 생각은 '이 녀석 밥 달라는 거구나'였다. 근데 내려다보는 고양이 눈이 너무 예뻤다. 아침 햇살 받아서 금색으로 빛나고 있었다. 이런 순간을 누군가한테 말하고 싶은데 말할 데가 없었다. 여기가 그런 곳이 될 수 있을까.",
    reactions: { empathy: 42, perspective: 3, heart: 35 },
    echoCount: 7,
    createdAt: "2026-03-31T09:20:00",
  },
  {
    id: "post-5",
    sparkId: "spark-2",
    sparkText: "요즘 자주 쓰는 단어 하나와 그 이유",
    author: "파란 아보카도",
    avatarColor: "#10B981",
    anonymous: false,
    content:
      "'괜찮아'를 정말 많이 쓴다. 친구한테도, 나한테도. 근데 생각해보면 진짜 괜찮은 건 아닌 경우가 더 많다. 그냥 습관이 된 것 같다. 무언가를 덮을 때 쓰는 단어. 오늘부터는 정말 괜찮을 때만 괜찮다고 말해보고 싶다.",
    reactions: { empathy: 56, perspective: 22, heart: 41 },
    echoCount: 12,
    createdAt: "2026-03-30T14:00:00",
  },
  {
    id: "post-6",
    sparkId: "spark-3",
    sparkText: "어릴 때랑 지금 달라진 것 하나",
    author: "느린 토마토",
    avatarColor: "#F59E0B",
    anonymous: false,
    content:
      "어릴 때는 비 오는 날이 좋았다. 우산 쓰고 물웅덩이 밟는 게 놀이였으니까. 지금은 비 오면 출근이 귀찮고 빨래가 안 마르고 우산을 또 잃어버릴까 걱정된다. 비가 나쁜 게 아니라 내가 변한 거겠지. 가끔은 일부러 우산 안 쓰고 걸어본다. 그때의 나를 다시 만날 수 있을까 해서.",
    reactions: { empathy: 38, perspective: 14, heart: 47 },
    echoCount: 8,
    createdAt: "2026-03-29T16:30:00",
  },
]

// ── Mock Echoes ─────────────────────────────────────────────

export const MOCK_ECHOES: EchoPost[] = [
  {
    id: "echo-1",
    sparkId: "spark-today",
    sparkText: "오늘 아침 처음 든 생각은?",
    parentId: "post-4",
    parentAuthor: "밤하늘 고래",
    parentExcerpt:
      "고양이가 내 얼굴 위에 올라와서 깼다. 첫 생각은 '이 녀석 밥 달라는 거구나'였다. 근데 내려다보는 고양이 눈이 너무 예뻤다.",
    author: "작은 행성",
    avatarColor: "#8B5CF6",
    anonymous: false,
    content:
      "나도 고양이 키우는데, 아침에 깨울 때가 하루 중 가장 좋은 순간이다. 누군가가 나를 필요로 한다는 감각. 사람한테 받기 어려운 종류의 필요. 그냥 '밥 줘'인 건데 그게 위로가 된다.",
    reactions: { empathy: 15, perspective: 8, heart: 20 },
    echoCount: 1,
    depth: 1,
    createdAt: "2026-03-31T10:45:00",
  },
  {
    id: "echo-2",
    sparkId: "spark-today",
    sparkText: "오늘 아침 처음 든 생각은?",
    parentId: "post-4",
    parentAuthor: "밤하늘 고래",
    parentExcerpt:
      "고양이가 내 얼굴 위에 올라와서 깼다. 첫 생각은 '이 녀석 밥 달라는 거구나'였다.",
    author: "익명",
    avatarColor: "#5A5A6A",
    anonymous: true,
    content:
      "이런 순간을 누군가한테 말하고 싶은데 말할 데가 없었다는 마지막 문장이 마음에 남았다. 나도 매일 그런 순간들이 있는데 그냥 흘려보낸다. 여기서라도 붙잡아둘 수 있으면 좋겠다.",
    reactions: { empathy: 22, perspective: 4, heart: 18 },
    echoCount: 0,
    depth: 1,
    createdAt: "2026-03-31T11:30:00",
  },
]

// ── Mock Drafts ─────────────────────────────────────────────

export const MOCK_DRAFTS: Draft[] = [
  {
    id: "draft-1",
    sparkId: "spark-2",
    sparkText: "요즘 자주 쓰는 단어 하나와 그 이유",
    content:
      "요즘 '몰라'를 진짜 많이 쓰는 것 같다. 뭘 물어봐도 모르겠고, 뭘 해야 할지도...",
    updatedAt: "2026-03-30T18:20:00",
  },
  {
    id: "draft-2",
    sparkId: "spark-4",
    sparkText: "마지막으로 진심으로 웃은 건 언제야?",
    content:
      "지난주에 친구랑 밤새 얘기하면서 웃었던 게 기억난다. 별 이유도 없이 그냥",
    updatedAt: "2026-03-28T23:15:00",
  },
]

// ── Mock Notifications ──────────────────────────────────────

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "notif-1",
    type: "echo",
    title: "작은 행성님이 내 글에 Echo를 남겼어요",
    message: "작은 행성님이 내 글에 Echo를 남겼어요",
    preview: "나도 고양이 키우는데, 아침에 깨울 때가...",
    time: "방금",
    createdAt: "2026-03-31T14:55:00",
    read: false,
    postId: "post-4",
    link: "/post/post-4",
  },
  {
    id: "notif-2",
    type: "reaction",
    title: "5명이 내 글에 반응했어요",
    message: "5명이 내 글에 반응했어요",
    preview: "오늘 아침 눈을 뜨자마자 든 생각은...",
    time: "1시간 전",
    createdAt: "2026-03-31T14:00:00",
    read: false,
    postId: "post-1",
    link: "/post/post-1",
  },
  {
    id: "notif-3",
    type: "system",
    title: "내 글이 Trending Chain이 됐어요!",
    message: "내 글이 Trending Chain이 됐어요!",
    preview: "고양이가 내 얼굴 위에 올라와서 깼다...",
    time: "3시간 전",
    createdAt: "2026-03-31T12:00:00",
    read: false,
    postId: "post-4",
    link: "/post/post-4",
  },
  {
    id: "notif-4",
    type: "echo",
    title: "느린 토마토님이 내 글에 Echo를 남겼어요",
    message: "느린 토마토님이 내 글에 Echo를 남겼어요",
    preview: "이런 순간을 누군가한테 말하고 싶은데...",
    time: "어제",
    createdAt: "2026-03-30T18:00:00",
    read: true,
    postId: "post-1",
    link: "/post/post-1",
  },
  {
    id: "notif-5",
    type: "spark",
    title: "오늘의 Spark가 공개됐어요 ✦",
    message: "오늘의 Spark가 공개됐어요 ✦",
    preview: "오늘 아침 처음 든 생각은?",
    time: "오전 9:00",
    createdAt: "2026-03-31T09:00:00",
    read: true,
    link: "/app/today",
  },
  {
    id: "notif-6",
    type: "reaction",
    title: "12명이 내 글에 반응했어요",
    message: "12명이 내 글에 반응했어요",
    preview: "어릴 때는 비 오는 날이 좋았다...",
    time: "2일 전",
    createdAt: "2026-03-29T10:00:00",
    read: true,
    postId: "post-6",
    link: "/post/post-6",
  },
]

// ── Weekly Recap ────────────────────────────────────────────

export const MOCK_WEEKLY_RECAP: WeeklyRecap = {
  weekRange: "3월 24일 — 3월 30일",
  postCount: 5,
  totalPosts: 5,
  totalEchoes: 8,
  totalChars: 1247,
  streak: 5,
  changePercent: 25,
  topEchoSentence:
    "가끔은 일부러 우산 안 쓰고 걸어본다. 그때의 나를 다시 만날 수 있을까 해서.",
  topReactions: { empathy: 56, perspective: 22, heart: 47 },
  mostReactedPost: {
    preview: "'괜찮아'를 정말 많이 쓴다. 친구한테도, 나한테도.",
    reactions: 119,
    echoes: 12,
  },
  keywords: ["아침", "기억", "계절", "고양이", "하늘"],
  highlight:
    "이번 주 당신은 매일 아침의 순간을 놓치지 않고 기록했어요. 작은 감각들을 붙잡아두는 습관이 만들어지고 있어요.",
}

// ── Admin Mock Data ─────────────────────────────────────────

export interface AdminSpark {
  id: string
  text: string
  type: SparkType
  hint: string
  date: string
  status: "published" | "scheduled" | "draft"
  responseCount: number
}

export interface AdminReport {
  id: string
  postId: string
  targetContent: string
  targetAuthor: string
  reason: string
  reportedBy: string
  reporterCount: number
  createdAt: string
  status: "pending" | "resolved" | "dismissed"
}

/** @deprecated Use AdminReport */
export type Report = AdminReport

export const ADMIN_SPARKS: AdminSpark[] = [
  {
    id: "as-1",
    text: "오늘 아침 처음 든 생각은?",
    type: "sensory",
    hint: "지하철에서 들은 노래, 창문으로 들어온 햇빛",
    date: "2026-03-31",
    status: "published",
    responseCount: 247,
  },
  {
    id: "as-2",
    text: "요즘 자주 쓰는 단어 하나와 그 이유",
    type: "opinion",
    hint: "카톡이나 인스타에서 습관적으로 쓰는 표현",
    date: "2026-03-30",
    status: "published",
    responseCount: 312,
  },
  {
    id: "as-3",
    text: "어릴 때랑 지금 달라진 것 하나",
    type: "recall",
    hint: "좋아하는 음식, 듣는 음악, 사람 대하는 방식",
    date: "2026-03-29",
    status: "published",
    responseCount: 289,
  },
  {
    id: "as-4",
    text: "마지막으로 진심으로 웃은 건 언제야?",
    type: "recall",
    hint: "억지 웃음 말고, 진짜 배가 아플 정도로",
    date: "2026-03-28",
    status: "published",
    responseCount: 198,
  },
  {
    id: "as-5",
    text: "지금 이 순간 들리는 소리를 적어봐",
    type: "sensory",
    hint: "에어컨 소리, 키보드 소리, 바깥 차 소리",
    date: "2026-03-27",
    status: "published",
    responseCount: 256,
  },
  {
    id: "as-6",
    text: "누군가에게 말하고 싶었지만 못 한 것",
    type: "opinion",
    hint: "",
    date: "2026-04-01",
    status: "scheduled",
    responseCount: 0,
  },
  {
    id: "as-7",
    text: "오늘 하루 중 가장 좋았던 5초",
    type: "sensory",
    hint: "",
    date: "2026-04-02",
    status: "scheduled",
    responseCount: 0,
  },
  {
    id: "as-8",
    text: "나만의 아침 루틴이 있다면",
    type: "recall",
    hint: "",
    date: "2026-04-03",
    status: "draft",
    responseCount: 0,
  },
]

export const ADMIN_REPORTS: AdminReport[] = [
  {
    id: "report-1",
    postId: "rp-1",
    targetContent:
      "이 글은 스팸성 광고 내용을 포함하고 있습니다. 특정 상품을 홍보하는 내용이 반복적으로 게시되고 있습니다.",
    targetAuthor: "수상한구름",
    reason: "spam",
    reportedBy: "조용한 번개",
    reporterCount: 3,
    createdAt: "2026-03-31T13:00:00",
    status: "pending",
  },
  {
    id: "report-2",
    postId: "rp-2",
    targetContent: "특정 집단에 대한 혐오 표현이 포함된 글입니다.",
    targetAuthor: "어두운밤",
    reason: "hate",
    reportedBy: "깊은 호수",
    reporterCount: 5,
    createdAt: "2026-03-31T11:00:00",
    status: "pending",
  },
  {
    id: "report-3",
    postId: "rp-3",
    targetContent: "글에 개인 전화번호와 주소가 포함되어 있습니다.",
    targetAuthor: "빠른바람",
    reason: "inappropriate",
    reportedBy: "파란 아보카도",
    reporterCount: 2,
    createdAt: "2026-03-31T09:00:00",
    status: "pending",
  },
  {
    id: "report-4",
    postId: "rp-4",
    targetContent: "반복적인 무의미한 내용 게시.",
    targetAuthor: "작은별",
    reason: "other",
    reportedBy: "밤하늘 고래",
    reporterCount: 1,
    createdAt: "2026-03-30T10:00:00",
    status: "resolved",
  },
]

// ── Nudge Questions ─────────────────────────────────────────

export const NUDGE_QUESTIONS = [
  "이 주제에서 뭐가 처음 떠올랐어?",
  "그때 어떤 기분이었어?",
  "그 순간을 다시 떠올리면 뭐가 보여?",
  "그게 지금의 너한테는 어떤 의미야?",
  "누군가에게 이 이야기를 전한다면 뭐라고 말할 것 같아?",
]

// ── Banned words for nickname filtering ─────────────────────

export const BANNED_WORDS = [
  "시발",
  "씨발",
  "개새끼",
  "병신",
  "지랄",
  "미친",
  "존나",
  "좆",
  "fuck",
  "shit",
  "ass",
  "bitch",
  "damn",
]

export const PERSONAL_INFO_PATTERNS = [
  /\d{2,3}-?\d{3,4}-?\d{4}/, // phone number
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/, // email
  /\d{6}-?\d{7}/, // resident ID
]

// ── Reflect Mock Data ───────────────────────────────────────

export interface ReflectResult {
  step: "summary" | "question" | "strength"
  question: string
  content: string
  feedback: string
  keywords: string[]
}

export const MOCK_REFLECT_FLOW: ReflectResult[] = [
  {
    step: "summary",
    question: "당신의 글이 어떤 이야기를 하고 있는지 정리해볼게요.",
    content:
      "당신은 일상의 작은 순간—아침의 봄바람, 나뭇잎의 변화—이 삶의 방향을 일깨운다고 말하고 있어요. '기록'이 그 순간을 붙잡는 방법이라는 주장이 글의 핵심인 것 같아요.",
    feedback:
      "당신은 일상의 작은 순간—아침의 봄바람, 나뭇잎의 변화—이 삶의 방향을 일깨운다고 말하고 있어요. '기록'이 그 순간을 붙잡는 방법이라는 주장이 글의 핵심인 것 같아요.",
    keywords: ["일상", "기록", "봄바람", "변화"],
  },
  {
    step: "question",
    question: "한 가지 더 생각해볼 질문이 있어요.",
    content:
      "이런 점이 궁금해요: 작은 변화들을 기록하는 건 관찰자의 습관일까요, 아니면 변화하고 싶은 의지의 표현일까요? 기록하지 않았던 작년과 기록하기 시작한 올해, 차이를 만드는 건 무엇일까요?",
    feedback:
      "이런 점이 궁금해요: 작은 변화들을 기록하는 건 관찰자의 습관일까요, 아니면 변화하고 싶은 의지의 표현일까요? 기록하지 않았던 작년과 기록하기 시작한 올해, 차이를 만드는 건 무엇일까요?",
    keywords: ["관찰", "습관", "의지", "변화"],
  },
  {
    step: "strength",
    question: "마지막으로, 글의 강점을 짚어볼게요.",
    content:
      "구체적인 감각 묘사가 글에 힘을 줘요. '따뜻한 봄바람이 얼굴을 스쳤다'라는 한 문장이 독자를 그 순간으로 끌어들이고 있어요. 개인적인 기억에서 보편적 공감으로 확장하는 구성이 자연스럽습니다.",
    feedback:
      "구체적인 감각 묘사가 글에 힘을 줘요. '따뜻한 봄바람이 얼굴을 스쳤다'라는 한 문장이 독자를 그 순간으로 끌어들이고 있어요. 개인적인 기억에서 보편적 공감으로 확장하는 구성이 자연스럽습니다.",
    keywords: ["감각", "묘사", "공감", "구성"],
  },
]

// ── Monthly Recap Mock Data ─────────────────────────────────

export interface MonthlyRecap {
  month: string
  totalPosts: number
  totalEchoes: number
  totalReactions: number
  writingStreak: number
  totalChars: number
  avgCharsPerPost: number
  mostActiveDay: string
  topKeywords: string[]
  keywords: string[]
  topPost: string
  highlight: string
}

export const MOCK_MONTHLY_RECAP: MonthlyRecap = {
  month: "2026년 3월",
  totalPosts: 22,
  totalEchoes: 15,
  totalReactions: 87,
  writingStreak: 14,
  totalChars: 8420,
  avgCharsPerPost: 383,
  mostActiveDay: "수요일",
  topKeywords: ["아침", "기억", "봄", "고양이", "하늘", "시간", "감정"],
  keywords: ["아침", "기억", "봄", "고양이", "하늘"],
  topPost: "아침 창밖으로 들어온 빛이 고양이 등을 따라 미끄러졌다",
  highlight:
    "이번 달 당신은 22개의 글을 통해 8,420자의 생각을 기록했어요. 특히 '기억'에 대한 감각적 묘사가 돋보였고, 매주 꾸준한 글쓰기 루틴이 자리잡고 있어요.",
}

// ── Helper functions ────────────────────────────────────────

export function getRelativeTime(dateStr: string): string {
  const now = new Date("2026-03-31T15:00:00")
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  const diffHour = Math.floor(diffMs / 3600000)
  const diffDay = Math.floor(diffMs / 86400000)

  if (diffMin < 1) return "방금"
  if (diffMin < 60) return `${diffMin}분 전`
  if (diffHour < 24) return `${diffHour}시간 전`
  if (diffDay < 7) return `${diffDay}일 전`
  return `${date.getMonth() + 1}월 ${date.getDate()}일`
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + "..."
}

export function containsBannedWord(text: string): boolean {
  const lower = text.toLowerCase()
  return BANNED_WORDS.some((word) => lower.includes(word))
}

export function containsPersonalInfo(text: string): boolean {
  return PERSONAL_INFO_PATTERNS.some((pattern) => pattern.test(text))
}

export function checkNicknameDuplicate(nickname: string): boolean {
  // Mock: "파란 아보카도" is taken
  const taken = ["파란 아보카도", "조용한 번개", "밤하늘 고래", "깊은 호수"]
  return taken.includes(nickname)
}
