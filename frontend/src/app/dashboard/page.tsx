import { BarChart2, LayoutPanelTop, ShieldCheck, Sparkles, UploadCloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function DashboardPage() {
  return (
    <div className="relative min-h-screen px-4 py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-50">
              <Sparkles className="h-4 w-4" />
              In progress
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-slate-50">
              Portfolio dashboard is almost here.
            </h1>
            <p className="max-w-2xl text-lg text-slate-200/80">
              Soon you&apos;ll monitor every simulation, save recurring strategies, and export clean reports—
              all from one cockpit powered by the same real-time data.
            </p>
          </div>
          <Button className="rounded-full border border-emerald-300/40 bg-emerald-400/10 px-4 py-3 text-emerald-50 hover:border-emerald-300 hover:text-emerald-100">
            Notify me
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-slate-800/80 bg-slate-900/70 shadow-xl shadow-emerald-500/10 backdrop-blur">
            <CardHeader className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-slate-50">
                <LayoutPanelTop className="h-5 w-5 text-emerald-300" />
                Portfolios
              </CardTitle>
              <CardDescription className="text-slate-300">
                Save and revisit multiple strategies with tags, notes, and timelines.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-slate-800/80 bg-slate-900/70 shadow-xl shadow-cyan-500/10 backdrop-blur">
            <CardHeader className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-slate-50">
                <BarChart2 className="h-5 w-5 text-cyan-300" />
                Performance views
              </CardTitle>
              <CardDescription className="text-slate-300">
                Compare scenarios, track lift over time, and keep a watchlist handy.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-slate-800/80 bg-slate-900/70 shadow-xl shadow-amber-500/10 backdrop-blur">
            <CardHeader className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-slate-50">
                <UploadCloud className="h-5 w-5 text-amber-300" />
                Exports & sharing
              </CardTitle>
              <CardDescription className="text-slate-300">
                Download monthly histories and share polished summaries with clients.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="border-slate-800/80 bg-slate-900/70 shadow-2xl shadow-emerald-500/15 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-slate-50">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              What to expect
            </CardTitle>
            <CardDescription className="text-slate-300">
              JWT-protected dashboards, saved simulations, and collaboration-ready views are on deck.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-slate-200">
            <p>Use the calculator today, and your results will soon map directly into this dashboard.</p>
            <p className="text-sm text-slate-400">
              If you want the dashboard prioritized sooner, drop a note and we&apos;ll keep you updated.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
