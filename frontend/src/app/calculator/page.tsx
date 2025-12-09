'use client'

import { useMemo, useState } from 'react'
import { format } from 'date-fns'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  LineChart as LineChartIcon,
  Shield,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  apiClient,
  InvestmentCalculationRequest,
  InvestmentCalculationResponse,
  TickerValidationResponse,
} from '@/lib/api'

type ChartPoint = {
  label: string
  invested: number
  value: number
  price: number
}

type Preset = {
  name: string
  description: string
  ticker: string
  initial: number
  monthly: number
  day: number
}

const defaultDates = (() => {
  const today = new Date()
  const end = today.toISOString().split('T')[0]
  const start = new Date()
  start.setFullYear(start.getFullYear() - 5)
  return { start: start.toISOString().split('T')[0], end }
})()

const presets: Preset[] = [
  {
    name: 'Balanced growth',
    description: 'Blue-chip with steady monthly buys',
    ticker: 'AAPL',
    initial: 2500,
    monthly: 600,
    day: 5,
  },
  {
    name: 'Index core',
    description: 'Passive S&P 500 exposure',
    ticker: 'VOO',
    initial: 1500,
    monthly: 400,
    day: 10,
  },
  {
    name: 'Tech momentum',
    description: 'Higher beta with disciplined cadence',
    ticker: 'NVDA',
    initial: 2000,
    monthly: 750,
    day: 15,
  },
]

const quickTickers = ['AAPL', 'MSFT', 'VOO', 'NVDA', 'SPY']

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null

  const invested = payload.find((item: any) => item.dataKey === 'invested')?.value ?? 0
  const value = payload.find((item: any) => item.dataKey === 'value')?.value ?? 0
  const price = payload.find((item: any) => item.dataKey === 'price')?.value ?? 0

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2 text-xs shadow-lg">
      <p className="font-semibold text-slate-100">{label}</p>
      <p className="text-emerald-300">Value {formatCurrency(value)}</p>
      <p className="text-slate-300">Invested {formatCurrency(invested)}</p>
      <p className="text-slate-400">Price ${price.toFixed(2)}</p>
    </div>
  )
}

export default function CalculatorPage() {
  const [formData, setFormData] = useState<InvestmentCalculationRequest>({
    ticker: presets[0].ticker,
    initial_investment: presets[0].initial,
    monthly_investment: presets[0].monthly,
    investment_day: presets[0].day,
    start_date: defaultDates.start,
    end_date: defaultDates.end,
  })
  const [result, setResult] = useState<InvestmentCalculationResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [tickerValidating, setTickerValidating] = useState(false)
  const [tickerValid, setTickerValid] = useState<boolean | null>(null)
  const [tickerInfo, setTickerInfo] = useState<string>('Validate a symbol to see live pricing')
  const [activePreset, setActivePreset] = useState<string>(presets[0].name)

  const chartData = useMemo<ChartPoint[]>(() => {
    if (!result) return []
    return result.monthly_data.map((month) => ({
      label: format(new Date(month.date), 'MMM yy'),
      invested: month.total_invested,
      value: month.total_shares * month.price,
      price: month.price,
    }))
  }, [result])

  const monthsTracked = result?.monthly_data.length ?? 0

  const validateTicker = async (ticker: string) => {
    if (!ticker.trim()) {
      setTickerValid(null)
      setTickerInfo('Enter a ticker to validate it against live data')
      return
    }

    setTickerValidating(true)
    try {
      const response: TickerValidationResponse = await apiClient.validateTicker(ticker.toUpperCase())
      setTickerValid(response.valid)
      if (response.valid) {
        setTickerInfo(`${response.name} • $${response.price?.toFixed(2)} ${response.currency}`)
      } else {
        setTickerInfo(response.message || 'Invalid ticker')
      }
    } catch (error) {
      setTickerValid(false)
      setTickerInfo('Error validating ticker')
    }
    setTickerValidating(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await apiClient.calculateInvestment(formData)
      setResult(response)
    } catch (error) {
      console.error('Calculation error:', error)
      alert('Error calculating investment. Please check your inputs and try again.')
    }

    setLoading(false)
  }

  const handleInputChange = (field: keyof InvestmentCalculationRequest, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    if (field === 'ticker') {
      setActivePreset(null)
      void validateTicker(value as string)
    }
  }

  const applyPreset = (preset: Preset) => {
    setFormData((prev) => ({
      ...prev,
      ticker: preset.ticker,
      initial_investment: preset.initial,
      monthly_investment: preset.monthly,
      investment_day: preset.day,
    }))
    setActivePreset(preset.name)
    void validateTicker(preset.ticker)
  }

  return (
    <div className="relative min-h-screen overflow-hidden pb-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 -top-20 h-72 w-72 rounded-full bg-emerald-400/15 blur-[120px]" />
        <div className="absolute right-0 top-10 h-64 w-64 rounded-full bg-amber-300/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 pt-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1">
                  Live market data
                </span>
                <span className="rounded-full border border-amber-200/30 bg-amber-200/10 px-3 py-1">
                  Dollar-cost averaging
                </span>
                <span className="rounded-full border border-slate-600/60 bg-slate-800/60 px-3 py-1">
                  Portfolio ready
                </span>
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl">
                  Investor calculator, reimagined for clarity.
                </h1>
                <p className="max-w-2xl text-lg text-slate-200/80">
                  Run confident simulations with real pricing, polished visuals, and instant feedback.
                  Track how disciplined monthly contributions compound across any ticker.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-emerald-300" />
                  <span>JWT + Google OAuth ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-amber-200" />
                  <span>Multi-year horizons</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-cyan-200" />
                  <span>Responsive shadcn UI</span>
                </div>
              </div>
            </div>
            <Card className="w-full max-w-sm border-emerald-300/30 bg-slate-900/70 text-left shadow-2xl shadow-emerald-500/20 backdrop-blur">
              <CardHeader className="space-y-1">
                <CardTitle className="flex items-center justify-between text-xl text-slate-50">
                  Session pulse
                  <ArrowUpRight className="h-5 w-5 text-emerald-300" />
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Validate a ticker and simulate with institutional-grade polish.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-emerald-400/20 bg-emerald-500/5 px-4 py-3">
                  <div>
                    <p className="text-sm text-emerald-200">Live validation</p>
                    <p className="text-lg font-semibold text-slate-50">
                      {tickerValid === true ? 'Ready to calculate' : 'Awaiting symbol'}
                    </p>
                  </div>
                  <CheckCircle2
                    className={`h-8 w-8 ${
                      tickerValid === true ? 'text-emerald-300' : 'text-slate-500'
                    }`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm text-slate-200">
                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
                    <p className="text-slate-400">Contribution cadence</p>
                    <p className="text-lg font-semibold text-slate-50">
                      Every {formData.investment_day || 1} day
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
                    <p className="text-slate-400">Time in market</p>
                    <p className="text-lg font-semibold text-slate-50">
                      {result ? `${monthsTracked} months` : 'Set a range'}
                    </p>
                  </div>
                </div>
                <div className="rounded-lg border border-amber-200/20 bg-amber-100/5 p-3 text-sm text-amber-50">
                  <p className="font-semibold text-amber-100">Pro tip</p>
                  <p className="text-amber-50/90">
                    Try a preset, validate the ticker, then run a simulation to see compounding over time.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <Card className="border-slate-800/80 bg-slate-900/70 shadow-xl shadow-emerald-500/10 backdrop-blur">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl text-slate-50">Build your plan</CardTitle>
                <CardDescription className="text-slate-300">
                  Select a ticker, set your cadence, and test how disciplined investing performs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  {quickTickers.map((ticker) => (
                    <Button
                      type="button"
                      key={ticker}
                      size="sm"
                      variant="ghost"
                      onClick={() => handleInputChange('ticker', ticker)}
                      className={`rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-100 hover:border-emerald-300 hover:text-emerald-100 ${
                        formData.ticker === ticker ? 'border-emerald-300/60 bg-emerald-400/10 text-emerald-100' : ''
                      }`}
                    >
                      {ticker}
                    </Button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="ticker" className="text-slate-200">
                        Stock ticker
                      </Label>
                      <Input
                        id="ticker"
                        type="text"
                        placeholder="e.g., AAPL, VOO, NVDA"
                        value={formData.ticker}
                        onChange={(e) => handleInputChange('ticker', e.target.value.toUpperCase())}
                        className="border-slate-700 bg-slate-900/60 text-slate-50"
                        required
                      />
                      <p className="text-xs text-slate-400">
                        {tickerValidating && 'Validating...'}
                        {tickerValid === true && !tickerValidating && (
                          <span className="text-emerald-300">{tickerInfo}</span>
                        )}
                        {tickerValid === false && !tickerValidating && (
                          <span className="text-rose-300">{tickerInfo}</span>
                        )}
                        {tickerValid === null && !tickerValidating && tickerInfo}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="investment_day" className="text-slate-200">
                        Investment day of month
                      </Label>
                      <Input
                        id="investment_day"
                        type="number"
                        min="1"
                        max="31"
                        placeholder="1"
                        value={formData.investment_day}
                        onChange={(e) => handleInputChange('investment_day', parseInt(e.target.value) || 1)}
                        className="border-slate-700 bg-slate-900/60 text-slate-50"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="initial_investment" className="text-slate-200">
                        Initial investment ($)
                      </Label>
                      <Input
                        id="initial_investment"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="2500"
                        value={formData.initial_investment || ''}
                        onChange={(e) =>
                          handleInputChange('initial_investment', parseFloat(e.target.value) || 0)
                        }
                        className="border-slate-700 bg-slate-900/60 text-slate-50"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="monthly_investment" className="text-slate-200">
                        Monthly investment ($)
                      </Label>
                      <Input
                        id="monthly_investment"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="600"
                        value={formData.monthly_investment || ''}
                        onChange={(e) =>
                          handleInputChange('monthly_investment', parseFloat(e.target.value) || 0)
                        }
                        className="border-slate-700 bg-slate-900/60 text-slate-50"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="start_date" className="text-slate-200">
                        Start date
                      </Label>
                      <Input
                        id="start_date"
                        type="date"
                        value={formData.start_date}
                        onChange={(e) => handleInputChange('start_date', e.target.value)}
                        className="border-slate-700 bg-slate-900/60 text-slate-50"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="end_date" className="text-slate-200">
                        End date
                      </Label>
                      <Input
                        id="end_date"
                        type="date"
                        value={formData.end_date}
                        onChange={(e) => handleInputChange('end_date', e.target.value)}
                        className="border-slate-700 bg-slate-900/60 text-slate-50"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {presets.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => applyPreset(preset)}
                        className={`flex flex-col rounded-xl border px-4 py-3 text-left text-sm transition ${
                          activePreset === preset.name
                            ? 'border-emerald-300/70 bg-emerald-400/10 text-emerald-100'
                            : 'border-slate-800 bg-slate-900/60 text-slate-200 hover:border-emerald-300/40 hover:text-emerald-50'
                        }`}
                      >
                        <span className="font-semibold">{preset.name}</span>
                        <span className="text-xs opacity-80">{preset.description}</span>
                      </button>
                    ))}
                  </div>

                  <Button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-300 px-4 py-6 text-base font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:shadow-amber-300/30"
                    disabled={loading || tickerValid === false}
                  >
                    {loading ? 'Calculating...' : 'Run simulation'}
                    <LineChartIcon className="h-5 w-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="border-slate-800/80 bg-slate-900/70 shadow-xl shadow-cyan-500/10 backdrop-blur">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl text-slate-50">
                  Insights in one glance
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Validation, progress, and contribution cadence at a glance before you calculate.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-slate-400">Ticker status</div>
                      {tickerValid === true && <CheckCircle2 className="h-5 w-5 text-emerald-300" />}
                      {tickerValid === false && <Sparkles className="h-5 w-5 text-rose-300" />}
                    </div>
                    <p className={`mt-2 text-lg font-semibold ${tickerValid ? 'text-emerald-200' : 'text-slate-50'}`}>
                      {tickerValidating ? 'Checking...' : tickerInfo}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-slate-400">Monthly cadence</div>
                      <Clock3 className="h-5 w-5 text-amber-200" />
                    </div>
                    <p className="mt-2 text-lg font-semibold text-slate-50">
                      ${formData.monthly_investment.toLocaleString()} / month
                    </p>
                    <p className="text-xs text-slate-400">Auto-invest on day {formData.investment_day}</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-400">Initial</p>
                    <p className="text-xl font-semibold text-slate-50">
                      {formatCurrency(formData.initial_investment)}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-400">Period</p>
                    <p className="text-xl font-semibold text-slate-50">
                      {formData.start_date} → {formData.end_date}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-400">Presets</p>
                    <p className="text-xl font-semibold text-slate-50">
                      {activePreset ?? 'Custom plan'}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-cyan-300/30 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-50">
                  <p className="font-semibold text-cyan-50">Interactive results</p>
                  <p className="text-cyan-50/80">
                    When you calculate, you will see returns, coverage, and a charted breakdown with monthly
                    history.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="border-slate-800/80 bg-slate-900/70 shadow-2xl shadow-emerald-500/15 backdrop-blur">
              <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle className="text-2xl text-slate-50">Performance snapshot</CardTitle>
                  <CardDescription className="text-slate-300">
                    Understand growth, total contributions, and return rate.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-100">
                  <TrendingUp className="h-4 w-4" />
                  {result ? `${result.ticker} ready` : 'Awaiting simulation'}
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                {result ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                      <p className="text-sm text-slate-400">Total invested</p>
                      <p className="text-3xl font-semibold text-slate-50">
                        {formatCurrency(result.total_invested)}
                      </p>
                      <p className="text-xs text-slate-400">
                        {monthsTracked} monthly contributions across the period.
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                      <p className="text-sm text-slate-400">Current value</p>
                      <p className="text-3xl font-semibold text-emerald-200">
                        {formatCurrency(result.current_value)}
                      </p>
                      <p className="text-xs text-slate-400">
                        Based on the latest close price for {result.ticker}.
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                      <p className="text-sm text-slate-400">Total return</p>
                      <p
                        className={`text-3xl font-semibold ${
                          result.total_return >= 0 ? 'text-emerald-200' : 'text-rose-200'
                        }`}
                      >
                        {formatCurrency(result.total_return)}
                      </p>
                      <p className="text-xs text-slate-400">Absolute gain/loss</p>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                      <p className="text-sm text-slate-400">Return %</p>
                      <p
                        className={`text-3xl font-semibold ${
                          result.total_return_percentage >= 0 ? 'text-emerald-200' : 'text-rose-200'
                        }`}
                      >
                        {result.total_return_percentage.toFixed(2)}%
                      </p>
                      <p className="text-xs text-slate-400">Time-weighted growth across the period</p>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900/40 p-6 text-slate-300">
                    Calculate a plan to see invested capital, current value, and return rates in one view.
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-slate-800/80 bg-slate-900/70 shadow-2xl shadow-cyan-500/15 backdrop-blur">
              <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="text-2xl text-slate-50">Performance curve</CardTitle>
                  <CardDescription className="text-slate-300">
                    Visualize cumulative value versus contributions.
                  </CardDescription>
                </div>
                <div className="rounded-full border border-cyan-300/40 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-100">
                  Responsive chart
                </div>
              </CardHeader>
              <CardContent className="h-[320px]">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#34d399" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#34d399" stopOpacity={0.02} />
                        </linearGradient>
                        <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#facc15" stopOpacity={0.15} />
                          <stop offset="95%" stopColor="#facc15" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                      <XAxis dataKey="label" stroke="#94a3b8" tickLine={false} />
                      <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                      <Tooltip content={<ChartTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#34d399"
                        fill="url(#colorValue)"
                        strokeWidth={2.5}
                        name="Value"
                      />
                      <Area
                        type="monotone"
                        dataKey="invested"
                        stroke="#facc15"
                        fill="url(#colorInvested)"
                        strokeWidth={2}
                        name="Invested"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-900/50 text-slate-300">
                    Run a simulation to see the value curve and contribution line.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="border-slate-800/80 bg-slate-900/70 shadow-2xl shadow-amber-500/10 backdrop-blur">
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-2xl text-slate-50">Monthly history</CardTitle>
                <CardDescription className="text-slate-300">
                  Track each deposit, share count, and cumulative totals.
                </CardDescription>
              </div>
              <div className="rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-sm font-medium text-amber-100">
                Transparent breakdown
              </div>
            </CardHeader>
            <CardContent>
              {result ? (
                <div className="max-h-[420px] overflow-hidden rounded-xl border border-slate-800">
                  <div className="max-h-[420px] overflow-y-auto">
                    <table className="min-w-full divide-y divide-slate-800">
                      <thead className="bg-slate-900/70 text-left text-xs uppercase text-slate-300">
                        <tr>
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3 text-right">Investment</th>
                          <th className="px-4 py-3 text-right">Price</th>
                          <th className="px-4 py-3 text-right">Shares</th>
                          <th className="px-4 py-3 text-right">Total invested</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-sm text-slate-100">
                        {result.monthly_data.map((month, index) => (
                          <tr key={`${month.date}-${index}`} className="hover:bg-slate-900/60">
                            <td className="px-4 py-3 text-slate-200">
                              {new Date(month.date).toLocaleDateString()}
                            </td>
                            <td className="px-4 py-3 text-right text-slate-100">
                              ${month.investment_amount.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-right text-slate-100">
                              ${month.price.toFixed(2)}
                            </td>
                            <td className="px-4 py-3 text-right text-slate-100">
                              {month.shares_bought.toFixed(4)}
                            </td>
                            <td className="px-4 py-3 text-right text-slate-100">
                              ${month.total_invested.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900/50 p-6 text-slate-300">
                  Your month-by-month breakdown will appear here after running a simulation.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
