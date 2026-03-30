import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes"

export default [
  index("routes/splash.tsx"),

  // Onboarding
  route("onboarding/1", "routes/onboarding/step1.tsx"),
  route("onboarding/2", "routes/onboarding/step2.tsx"),
  route("onboarding/3", "routes/onboarding/step3.tsx"),

  // Auth
  route("auth/signup", "routes/auth/signup.tsx"),
  route("auth/verify", "routes/auth/verify.tsx"),

  // Main App (tabbed)
  route("app", "routes/app/layout.tsx", [
    index("routes/app/index.tsx"),
    route("today", "routes/app/today.tsx"),
    route("discover", "routes/app/discover.tsx"),
    route("archive", "routes/app/archive.tsx"),
    route("me", "routes/app/me.tsx"),
  ]),

  // Editor
  route("editor", "routes/editor.tsx"),
  route("editor/echo/:id", "routes/editor-echo.tsx"),

  // Submit & Feed
  route("submit", "routes/submit.tsx"),
  route("feed", "routes/feed.tsx"),

  // Content
  route("post/:id", "routes/post.tsx"),

  // AI Reflect
  route("reflect", "routes/reflect.tsx"),

  // User features
  route("settings", "routes/settings.tsx"),
  route("notifications", "routes/notifications.tsx"),
  route("pro", "routes/pro.tsx"),
  route("weekly-recap", "routes/weekly-recap.tsx"),

  // Admin
  route("admin", "routes/admin/layout.tsx", [
    index("routes/admin/dashboard.tsx"),
    route("sparks", "routes/admin/sparks.tsx"),
    route("reports", "routes/admin/reports.tsx"),
  ]),
] satisfies RouteConfig
