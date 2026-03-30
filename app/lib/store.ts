// ============================================================
// DRAFT Platform — Simple Reactive Store (Prototype)
// ============================================================

import { useSyncExternalStore, useCallback } from "react"

export interface UserProfile {
  nickname: string
  avatarColor: string
  email: string
  joinDate: string
  isPro: boolean
}

export interface AppState {
  isLoggedIn: boolean
  hasCompletedOnboarding: boolean
  user: UserProfile | null
  todayWritten: boolean
  currentDraft: string
  currentSparkId: string
  publishMode: "anonymous" | "nickname"
  nudgeUsedToday: number
  reflectUsedMonth: number
  focusModeEnabled: boolean
  savedSparks: string[]
  nicknameLastChanged: string | null
  accountDeactivated: boolean
  deactivateRequestDate: string | null
  deleteRequestDate: string | null
  submittedPostIds: string[]
  submittedAt: Record<string, string>
  hiddenPostIds: string[]
  postVisibility: Record<string, "public" | "private">
  settings: {
    theme: "light" | "dark" | "system"
    defaultPublishMode: "anonymous" | "nickname"
    sparkNotif: boolean
    echoNotif: boolean
    reactionNotif: boolean
    sleepMode: boolean
    sleepStart: string
    sleepEnd: string
    nudgeDelay: 15 | 30 | 60 | 120
  }
}

const DEFAULT_STATE: AppState = {
  isLoggedIn: false,
  hasCompletedOnboarding: false,
  user: null,
  todayWritten: false,
  currentDraft: "",
  currentSparkId: "spark-today",
  publishMode: "nickname",
  nudgeUsedToday: 0,
  reflectUsedMonth: 0,
  focusModeEnabled: false,
  savedSparks: [],
  nicknameLastChanged: null,
  accountDeactivated: false,
  deactivateRequestDate: null,
  deleteRequestDate: null,
  submittedPostIds: [],
  submittedAt: {},
  hiddenPostIds: [],
  postVisibility: {},
  settings: {
    theme: "system",
    defaultPublishMode: "nickname",
    sparkNotif: true,
    echoNotif: true,
    reactionNotif: true,
    sleepMode: false,
    sleepStart: "23:00",
    sleepEnd: "08:00",
    nudgeDelay: 30,
  },
}

function loadState(): AppState {
  if (typeof window === "undefined") return DEFAULT_STATE
  try {
    const saved = localStorage.getItem("draft-app-state")
    if (saved) {
      const parsed = JSON.parse(saved)
      return {
        ...DEFAULT_STATE,
        ...parsed,
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings ?? {}) },
      }
    }
  } catch {
    // ignore parse errors
  }
  return DEFAULT_STATE
}

let state: AppState = loadState()
const listeners = new Set<() => void>()

function emitChange() {
  for (const listener of listeners) {
    listener()
  }
}

export function getState(): AppState {
  return state
}

export function setState(
  update: Partial<AppState> | ((prev: AppState) => Partial<AppState>)
): void {
  const partial = typeof update === "function" ? update(state) : update
  state = { ...state, ...partial }
  if (typeof window !== "undefined") {
    localStorage.setItem("draft-app-state", JSON.stringify(state))
  }
  emitChange()
}

export function resetState(): void {
  state = DEFAULT_STATE
  if (typeof window !== "undefined") {
    localStorage.removeItem("draft-app-state")
  }
  emitChange()
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): AppState {
  return state
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_STATE)
}

export function useAppSelector<T>(selector: (s: AppState) => T): T {
  const select = useCallback(() => selector(getSnapshot()), [selector])
  const selectServer = useCallback(() => selector(DEFAULT_STATE), [selector])
  return useSyncExternalStore(subscribe, select, selectServer)
}
