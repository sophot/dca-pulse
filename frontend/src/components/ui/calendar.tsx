import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker, useDayPicker, useNavigation } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function EditableCaptionLabel({
  id,
  displayMonth,
}: {
  id?: string
  displayMonth: Date
}) {
  const { classNames, styles, formatters, locale } = useDayPicker()
  const { goToMonth } = useNavigation()
  const [isEditing, setIsEditing] = React.useState(false)
  const [yearValue, setYearValue] = React.useState(() =>
    String(displayMonth.getFullYear())
  )
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    setYearValue(String(displayMonth.getFullYear()))
  }, [displayMonth])

  React.useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  const commitYear = () => {
    const nextYear = Number.parseInt(yearValue, 10)
    if (!Number.isNaN(nextYear) && nextYear >= 1900 && nextYear <= 2100) {
      goToMonth(new Date(nextYear, displayMonth.getMonth(), 1))
    }
    setIsEditing(false)
  }

  const cancelEdit = () => {
    setYearValue(String(displayMonth.getFullYear()))
    setIsEditing(false)
  }

  return (
    <div
      className={classNames.caption_label}
      style={styles.caption_label}
      aria-live="polite"
      role="presentation"
      id={id}
    >
      <span className="mr-1">
        {formatters.formatMonthCaption(displayMonth, { locale })}
      </span>
      {isEditing ? (
        <input
          ref={inputRef}
          value={yearValue}
          onChange={(event) => setYearValue(event.target.value)}
          onBlur={commitYear}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              commitYear()
            }
            if (event.key === "Escape") {
              event.preventDefault()
              cancelEdit()
            }
          }}
          className="w-[6ch] rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 text-center text-xs text-slate-100 outline-none focus:border-emerald-300/60"
          inputMode="numeric"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="rounded-md px-1 text-slate-100 transition hover:text-emerald-200"
          aria-label="Edit year"
        >
          {formatters.formatYearCaption(displayMonth, { locale })}
        </button>
      )}
    </div>
  )
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col gap-4 sm:flex-row sm:gap-6",
        month: "space-y-3",
        caption: "relative flex items-center justify-center pt-1",
        caption_label: "text-sm font-semibold text-slate-100",
        nav: "flex items-center gap-1",
        nav_button: cn(
          buttonVariants({ variant: "ghost" }),
          "h-7 w-7 bg-transparent p-0 text-slate-200 opacity-70 hover:opacity-100"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell: "w-8 rounded-md text-[0.7rem] font-medium uppercase text-slate-500",
        row: "mt-2 flex w-full",
        cell: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-8 w-8 p-0 text-slate-200 aria-selected:opacity-100"
        ),
        day_selected: "bg-emerald-400 text-slate-950 hover:bg-emerald-300 focus:bg-emerald-300",
        day_today: "bg-slate-800 text-slate-100",
        day_outside: "text-slate-600 opacity-50",
        day_disabled: "text-slate-600 opacity-50",
        day_range_start: "bg-emerald-400 text-slate-950",
        day_range_end: "bg-emerald-400 text-slate-950",
        day_range_middle: "bg-emerald-500/15 text-slate-100",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: () => <ChevronLeft className="h-4 w-4" />,
        IconRight: () => <ChevronRight className="h-4 w-4" />,
        CaptionLabel: EditableCaptionLabel,
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
