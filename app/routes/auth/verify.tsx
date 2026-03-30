import { useState, useEffect, useRef } from "react"
import { Link, useNavigate, useSearchParams } from "react-router"
import { ChevronLeftIcon } from "lucide-react"

export default function Verify() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const email = searchParams.get("email") ?? "user@example.com"

  const [code, setCode] = useState(["", "", "", "", "", ""])
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes
  const [error, setError] = useState("")
  const [attempts, setAttempts] = useState(0)
  const [blocked, setBlocked] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  function handleInput(index: number, value: string) {
    if (blocked) return
    const digit = value.replace(/\D/g, "").slice(-1)
    const newCode = [...code]
    newCode[index] = digit
    setCode(newCode)
    setError("")

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto-submit when all 6 digits entered
    if (newCode.every((d) => d !== "")) {
      const entered = newCode.join("")
      if (entered === "123456") {
        navigate("/onboarding/2")
      } else {
        const newAttempts = attempts + 1
        setAttempts(newAttempts)
        if (newAttempts >= 3) {
          setBlocked(true)
          setError("5분 후에 다시 시도해주세요")
          setTimeout(() => {
            setBlocked(false)
            setAttempts(0)
            setError("")
          }, 300000)
        } else {
          setError("코드가 맞지 않아요")
          setCode(["", "", "", "", "", ""])
          setTimeout(() => inputRefs.current[0]?.focus(), 100)
        }
      }
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  return (
    <div className="draft-container flex flex-col bg-background px-6 pb-8">
      {/* Header */}
      <div className="flex h-14 items-center pt-12">
        <Link
          to="/auth/signup"
          className="flex items-center text-muted-foreground hover:text-foreground"
        >
          <ChevronLeftIcon className="size-5" />
        </Link>
      </div>

      <div className="mt-8">
        <h1 className="font-heading text-[26px] font-bold text-foreground">
          코드를 입력해주세요
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {email}으로
          <br />
          6자리 코드를 보냈어요
        </p>
      </div>

      {/* Code input */}
      <div className="mt-10 flex justify-center gap-2.5">
        {code.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleInput(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            disabled={blocked}
            className={`size-12 rounded-xl border bg-muted text-center text-lg font-semibold text-foreground transition-all outline-none focus:border-primary focus:ring-2 focus:ring-ring/20 sm:size-14 ${
              error ? "border-red-500/50" : "border-border"
            } ${blocked ? "opacity-50" : ""}`}
            aria-label={`인증 코드 ${i + 1}번째 자리`}
          />
        ))}
      </div>

      {/* Timer */}
      <div className="mt-6 text-center">
        {blocked ? (
          <p className="text-sm font-medium text-red-400">{error}</p>
        ) : error ? (
          <p className="text-sm text-red-400">{error}</p>
        ) : (
          <p className="font-mono text-sm font-medium text-ring">
            {String(minutes).padStart(2, "0")}:
            {String(seconds).padStart(2, "0")}
          </p>
        )}
      </div>

      {/* Resend */}
      <div className="mt-8 text-center">
        {timeLeft === 0 ? (
          <button
            type="button"
            onClick={() => {
              setTimeLeft(600)
              setCode(["", "", "", "", "", ""])
              setError("")
              setAttempts(0)
              setBlocked(false)
              inputRefs.current[0]?.focus()
            }}
            className="text-sm font-medium text-ring hover:underline"
          >
            코드 다시 받기
          </button>
        ) : (
          <span className="text-sm text-muted-foreground/50">
            코드 다시 받기
          </span>
        )}
      </div>

      {/* Hint */}
      <p className="mt-auto text-center text-xs text-muted-foreground/40">
        테스트용 코드: 123456
      </p>
    </div>
  )
}

