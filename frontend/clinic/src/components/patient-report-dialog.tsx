"use client"

import { useState } from "react"
import { FileDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const DUMMY_EXERCISES = [
  "Seated Knee Extension",
  "Standing Wall Squat",
  "Ankle Pumps",
  "Hip Abduction",
  "Bird Dog",
]

function csvField(value: string | number): string {
  const text = String(value)
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

function randomDateBetween(start: Date, end: Date): Date {
  const t = start.getTime() + Math.random() * (end.getTime() - start.getTime())
  return new Date(t)
}

function buildDummyCsv(
  patientName: string,
  condition: string,
  start: string,
  end: string
): string {
  const startDate = new Date(start)
  const endDate = new Date(end)
  const rowCount = 10

  const rows = Array.from({ length: rowCount }, () => {
    const date = randomDateBetween(startDate, endDate).toISOString().slice(0, 10)
    const exercise = DUMMY_EXERCISES[Math.floor(Math.random() * DUMMY_EXERCISES.length)]
    const score = Math.floor(Math.random() * 10) + 1
    const adherence = score >= 7 ? "On Time" : score >= 4 ? "Overdue" : "Missed"
    return [date, exercise, score, adherence]
  }).sort((a, b) => String(a[0]).localeCompare(String(b[0])))

  const header = [
    `Report for ${patientName} (${condition})`,
    `Date range: ${start} to ${end}`,
    "",
    ["Date", "Exercise", "Score (/10)", "Adherence"].map(csvField).join(","),
  ]

  const body = rows.map((row) => row.map(csvField).join(","))

  return [...header, ...body].join("\n")
}

function downloadCsv(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function PatientReportDialog({
  patientName,
  condition,
}: {
  patientName: string
  condition: string
}) {
  const [open, setOpen] = useState(false)
  const today = new Date().toISOString().slice(0, 10)
  const [startDate, setStartDate] = useState(today)
  const [endDate, setEndDate] = useState(today)

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault()
    const csv = buildDummyCsv(patientName, condition, startDate, endDate)
    const safeName = patientName.replace(/\s+/g, "_")
    downloadCsv(`${safeName}_report_${startDate}_to_${endDate}.csv`, csv)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>
        <FileDownIcon />
        Reports
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>Generate Report</DialogTitle>
            <DialogDescription>
              Choose a date range for {patientName}&apos;s report.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            <Label htmlFor="report-start">Start Date</Label>
            <Input
              id="report-start"
              type="date"
              value={startDate}
              max={endDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="report-end">End Date</Label>
            <Input
              id="report-end"
              type="date"
              value={endDate}
              min={startDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>
          <DialogFooter>
            <Button type="submit">
              <FileDownIcon />
              Download
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
