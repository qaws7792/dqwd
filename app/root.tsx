import { useEffect } from "react"
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from "react-router"

import type { Route } from "./+types/root"
import { useAppSelector } from "~/lib/store"
import "./app.css"

// 페이지 로드 시 FOUC(테마 깜빡임)를 방지하는 인라인 스크립트
const themeInitScript = `(function(){try{var s=JSON.parse(localStorage.getItem('draft-app-state')||'{}');var t=(s.settings&&s.settings.theme)||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="theme-color" content="#0A0A0F" />
        {/* 테마 초기화: 렌더링 전 실행하여 FOUC 방지 */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap"
          rel="stylesheet"
        />
        <Meta />
        <Links />
      </head>
      <body className="antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

// 스토어의 theme 설정을 실시간으로 <html> 클래스에 동기화
function ThemeSync() {
  const theme = useAppSelector((s) => s.settings.theme ?? "system")

  useEffect(() => {
    function applyTheme() {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches
      const isDark = theme === "dark" || (theme === "system" && prefersDark)
      document.documentElement.classList.toggle("dark", isDark)
    }

    applyTheme()

    if (theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)")
      mq.addEventListener("change", applyTheme)
      return () => mq.removeEventListener("change", applyTheme)
    }
  }, [theme])

  return null
}

export default function App() {
  return (
    <>
      <ThemeSync />
      <Outlet />
    </>
  )
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!"
  let details = "An unexpected error occurred."
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error"
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <main className="container mx-auto p-4 pt-16">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full overflow-x-auto p-4">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  )
}
