import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { Button } from "~/components/ui/button"
import { Input } from "~/components/ui/input"
import { ChevronLeftIcon, MailIcon } from "lucide-react"
import { setState } from "~/lib/store"

export default function Signup() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [mode, setMode] = useState<"default" | "magic-link">("default")
  const [magicLinkSent, setMagicLinkSent] = useState(false)

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  function handleEmailSubmit() {
    if (!isValidEmail) return
    navigate(`/auth/verify?email=${encodeURIComponent(email)}`)
  }

  function handleSocialLogin(provider: "apple" | "google") {
    // Mock: social login — AUTH-001, AUTH-016 (no profile photo)
    setState({
      isLoggedIn: true,
      user: {
        nickname: "",
        avatarColor: "#7C6FFF",
        email: provider === "apple" ? "user@icloud.com" : "user@gmail.com",
        joinDate: "2026-03-31",
        isPro: false,
      },
    })
    // AUTH-007: 가입 완료 시 닉네임 설정 화면으로 자동 전환
    navigate("/onboarding/2")
  }

  function handleMagicLinkSend() {
    if (!isValidEmail) return
    setMagicLinkSent(true)
  }

  function handleMagicLinkVerify() {
    // Mock: AUTH-006 simulate magic link click
    setState({
      isLoggedIn: true,
      user: {
        nickname: "",
        avatarColor: "#7C6FFF",
        email,
        joinDate: "2026-03-31",
        isPro: false,
      },
    })
    navigate("/onboarding/2")
  }

  return (
    <div className="draft-container flex flex-col bg-background px-6 pb-8">
      {/* Header */}
      <div className="flex h-14 items-center gap-3 pt-12">
        <Link
          to="/onboarding/1"
          className="flex items-center text-muted-foreground hover:text-foreground"
        >
          <ChevronLeftIcon className="size-5" />
        </Link>
        <span className="font-heading text-sm font-semibold tracking-[0.1em] text-muted-foreground">
          DRAFT
        </span>
      </div>

      <div className="mt-8">
        <h1 className="font-heading text-[26px] font-bold text-foreground">
          시작하기
        </h1>
      </div>

      {/* Social login — AUTH-001 */}
      <div className="mt-8 flex flex-col gap-3">
        <Button
          size="xl"
          className="w-full rounded-2xl border-0 bg-white text-black hover:bg-white/90"
          onClick={() => handleSocialLogin("apple")}
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
          </svg>
          애플로 계속하기
        </Button>
        <Button
          size="xl"
          variant="outline"
          className="w-full rounded-2xl"
          onClick={() => handleSocialLogin("google")}
        >
          <svg className="size-5" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          구글로 계속하기
        </Button>
      </div>

      {/* Divider */}
      <div className="my-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground/40">또는</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Mode toggle — AUTH-006: magic link support */}
      <div className="mb-4 flex gap-2">
        <button
          type="button"
          onClick={() => {
            setMode("default")
            setMagicLinkSent(false)
          }}
          className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
            mode === "default"
              ? "bg-primary text-white"
              : "bg-muted text-muted-foreground/50"
          }`}
        >
          인증 코드
        </button>
        <button
          type="button"
          onClick={() => setMode("magic-link")}
          className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
            mode === "magic-link"
              ? "bg-primary text-white"
              : "bg-muted text-muted-foreground/50"
          }`}
        >
          매직 링크
        </button>
      </div>

      {/* Email input */}
      <div className="flex flex-col gap-4">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일 주소"
          className="rounded-xl"
          onKeyDown={(e) =>
            e.key === "Enter" &&
            (mode === "default" ? handleEmailSubmit() : handleMagicLinkSend())
          }
        />

        {mode === "default" ? (
          <Button
            size="xl"
            className="w-full rounded-2xl"
            disabled={!isValidEmail}
            onClick={handleEmailSubmit}
          >
            인증 코드 받기
          </Button>
        ) : magicLinkSent ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
              <MailIcon className="size-5 text-ring" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  매직 링크를 보냈어요
                </p>
                <p className="text-xs text-muted-foreground/50">
                  {email} 메일함을 확인하세요
                </p>
              </div>
            </div>
            <Button
              size="xl"
              variant="outline"
              className="w-full rounded-2xl"
              onClick={handleMagicLinkVerify}
            >
              (테스트) 매직 링크 클릭 시뮬레이션
            </Button>
            <button
              type="button"
              onClick={() => setMagicLinkSent(false)}
              className="w-full text-center text-sm text-muted-foreground/50"
            >
              다시 보내기
            </button>
          </div>
        ) : (
          <Button
            size="xl"
            className="w-full rounded-2xl"
            disabled={!isValidEmail}
            onClick={handleMagicLinkSend}
          >
            매직 링크 보내기
          </Button>
        )}
      </div>

      <p className="mt-4 text-center text-[11px] text-muted-foreground/30">
        소셜 로그인 시 프로필 사진은 가져오지 않아요
      </p>

      {/* Legal */}
      <p className="mt-auto pt-8 text-center text-xs leading-relaxed text-muted-foreground/60">
        시작하면 <span className="underline underline-offset-2">이용약관</span>
        과{" "}
        <span className="underline underline-offset-2">개인정보처리방침</span>에
        동의한 것으로 간주해요
      </p>
    </div>
  )
}
