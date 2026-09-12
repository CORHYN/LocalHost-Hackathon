import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockPatients, statusLabel, type AdherenceStatus } from "@/lib/mock-patients"

function statusVariant(status: AdherenceStatus): "default" | "secondary" | "destructive" {
  if (status === "on-time") return "default"
  if (status === "overdue") return "secondary"
  return "destructive"
}

function scoreClass(score: number) {
  if (score >= 8) return "text-green-600 dark:text-green-400"
  if (score >= 5) return "text-yellow-600 dark:text-yellow-400"
  return "text-red-600 dark:text-red-400"
}

export default function DashboardPage() {
  const total = mockPatients.length
  const onTime = mockPatients.filter((p) => p.status === "on-time").length
  const atRisk = mockPatients.filter((p) => p.status !== "on-time").length
  const avgScore = (
    mockPatients.reduce((sum, p) => sum + p.score, 0) / total
  ).toFixed(1)

  const stats = [
    { label: "Total Patients", value: total },
    { label: "On Time", value: onTime },
    { label: "At Risk", value: atRisk },
    { label: "Avg. Score", value: `${avgScore}/10` },
  ]

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="grid auto-rows-min gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Patients</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Condition / Program</TableHead>
                <TableHead>Last Submission</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">
                    <Link href={`/patients/${patient.id}`} className="hover:underline">
                      {patient.name}
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {patient.condition}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {patient.lastSubmission}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(patient.status)}>
                      {statusLabel[patient.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className={`text-right font-semibold ${scoreClass(patient.score)}`}>
                    {patient.score}/10
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
