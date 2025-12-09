import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-16">
      <div className="max-w-5xl grid w-full items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 text-slate-50">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-50">
            <Sparkles className="h-4 w-4" />
            Coming soon
          </div>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Seamless sign-in for your investment cockpit.
          </h1>
          <p className="max-w-2xl text-lg text-slate-200/80">
            Google OAuth and JWT-backed sessions will land here. Centralize your saved simulations,
            dashboards, and guardrails once authentication is enabled.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              Secure tokens
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-200" />
              Google-first onboarding
            </div>
          </div>
        </div>

        <Card className="border-slate-800/80 bg-slate-900/70 shadow-xl shadow-emerald-500/15 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-2xl text-slate-50">Sign in</CardTitle>
            <CardDescription className="text-slate-300">
              Authentication is being wired to the backend. Use the calculator while we finish the flow.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              disabled
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-300 px-4 py-3 text-base font-semibold text-slate-950 opacity-80"
            >
              Continue with Google
              <ArrowRight className="h-4 w-4" />
            </Button>
            <p className="text-sm text-slate-400">
              While sign-in is finalizing, your simulations run without login. Saved portfolios will appear here
              once authentication is live.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
