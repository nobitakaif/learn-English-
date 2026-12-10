

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "../ui/button";
import type { RenderData, DailyPlan, Phase, Week } from "@/types/roadmap";

export function RenderRoadmap({
  data,
  isLoading = false,
  onStartDay,
}: {
  data?: RenderData | null;
  isLoading?: boolean;
  onStartDay?: (day: DailyPlan) => void;
}) {
  if (isLoading || !data) {
    return <p>Loading roadmap...</p>;
  }

  if (!Array.isArray(data.phases) || !data.phases.length) {
    return <p>No phases received.</p>;
  }

  const totalWeeks = data.phases.reduce(
    (total, phase) => total + phase.weeks.length,
    0
  );

  const totalDays = data.phases.reduce(
    (total, phase) =>
      total +
      phase.weeks.reduce(
        (weekTotal, week) => weekTotal + (week.daily_plan?.length ?? 0),
        0
      ),
    0
  );

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 pb-12">

      {/* Overview */}
      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">
            YOUR LEARNING JOURNEY
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Your English Roadmap
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            A personalized learning journey designed to improve
            your vocabulary, grammar and reading skills.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <StatCard label="Total Days" value={totalDays} />
          <StatCard label="Total Weeks" value={totalWeeks} />
          <StatCard label="Total Phases" value={data.phases.length} />
        </div>
      </div>

      {/* Phases */}
      <div className="space-y-4">
        {data.phases.map((phase, index) => (
          <PhaseCard
            key={phase.name}
            phase={phase}
            index={index}
            onStartDay={onStartDay}
          />
        ))}
      </div>
    </div>
  );
}


function StatCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <p className="text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}


function PhaseCard({
  phase,
  index,
  onStartDay,
}: {
  phase: Phase;
  index: number;
  onStartDay?: (day: DailyPlan) => void;
}) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      className="overflow-hidden rounded-2xl border bg-white"
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Phase {index + 1}
          </p>
          <h2 className="font-semibold text-lg">{phase.name}</h2>
          <p className="text-xs text-muted-foreground">
            {phase.weeks.length} weeks
          </p>
        </div>

        <motion.span animate={{ rotate: open ? 180 : 0 }}>
          <span className="text-xl">⌄</span>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t p-4 sm:p-5">
              {/* Phase overview */}
              <ul className="space-y-2 pl-5 text-sm text-muted-foreground list-disc">
                {phase.weeks[0]?.points.slice(0, 0).map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>

              {phase.weeks.map((week) => (
                <WeekCard
                  key={week.week_number}
                  week={week}
                  onStartDay={onStartDay}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}


function WeekCard({
  week,
  onStartDay,
}: {
  week: Week;
  onStartDay?: (day: DailyPlan) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <article className="overflow-hidden rounded-xl border bg-slate-50/60">

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 p-4 text-left"
      >
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-slate-200 px-2 py-1 text-xs font-medium">
              Week {week.week_number}
            </span>

            <span className="text-xs text-muted-foreground">
              {week.days}
            </span>
          </div>

          <h3 className="text-sm font-semibold">{week.title}</h3>
          <p className="text-xs text-muted-foreground">
            {week.daily_plan?.length ?? 0} daily lessons
          </p>
        </div>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          className="text-muted-foreground"
        >
          ⌄
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t bg-white p-4">

              {/* Weekly goals */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  This week's goals
                </p>

                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {week.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>

              {/* Daily lessons */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Daily learning plan
                </p>

                {week.daily_plan?.map((day) => (
                  <DayCard
                    key={day.day_number}
                    day={day}
                    onStartDay={onStartDay}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}


function DayCard({
  day,
  onStartDay,
}: {
  day: DailyPlan;
  onStartDay?: (day: DailyPlan) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 bg-white">

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 p-3 text-left"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-semibold">
            {day.day_number}
          </div>

          <div className="min-w-0">
            <p className="text-[11px] text-muted-foreground">
              DAY {day.day_number}
            </p>
            <h4 className="truncate text-sm font-medium">
              {day.title}
            </h4>
          </div>
        </div>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          className="shrink-0 text-muted-foreground"
        >
          ⌄
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t px-4 py-4">

              <ul className="space-y-2">
                {day.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                  >
                    <span className="mt-1 text-xs text-slate-400">
                      ●
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <Button
                className="w-full"
                onClick={() => onStartDay?.(day)}
              >
                Start Day {day.day_number}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
