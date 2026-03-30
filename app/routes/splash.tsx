import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { useAppState } from "~/lib/store"

export default function Splash() {
  const [show, setShow] = useState(true)
  const navigate = useNavigate()
  const { isLoggedIn, hasCompletedOnboarding } = useAppState()

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false)
      if (isLoggedIn && hasCompletedOnboarding) {
        navigate("/app/today", { replace: true })
      } else if (isLoggedIn) {
        navigate("/onboarding/1", { replace: true })
      } else {
        navigate("/onboarding/1", { replace: true })
      }
    }, 2000)
    return () => clearTimeout(timer)
  }, [isLoggedIn, hasCompletedOnboarding, navigate])

  if (!show) return null

  return (
    <div className="grain-overlay draft-container flex flex-col items-center justify-center bg-background">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[100px]" />
      </div>

      {/* Logo */}
      <div className="animate-scale-in relative flex flex-col items-center gap-3">
        <h1 className="font-heading text-5xl font-bold tracking-[0.15em] text-foreground">
          DRAFT
        </h1>
        <p className="animate-fade-in stagger-2 font-display text-base text-muted-foreground">
          초고도 괜찮아
        </p>
      </div>

      {/* Loading dots */}
      <div className="absolute bottom-24 flex gap-2">
        <span
          className="animate-dot-pulse size-1.5 rounded-full bg-primary"
          style={{ animationDelay: "0s" }}
        />
        <span
          className="animate-dot-pulse size-1.5 rounded-full bg-primary"
          style={{ animationDelay: "0.2s" }}
        />
        <span
          className="animate-dot-pulse size-1.5 rounded-full bg-primary"
          style={{ animationDelay: "0.4s" }}
        />
      </div>
    </div>
  )
}

