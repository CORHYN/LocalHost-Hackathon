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
import { healthStatusForPatient, type HealthStatus } from "@/lib/mock-submissions"

function statusVariant(status: AdherenceStatus): "default" | "secondary" | "destructive" {
  if (status === "on-time") return "default"
  if (status === "overdue") return "secondary"
  return "destructive"
}

function healthVariant(status: HealthStatus): "default" | "secondary" | "destructive" {
  if (status === "On Track") return "default"
  if (status === "Needs Attention") return "secondary"
  return "destructive"
}

export default function PatientsPage() {
  return (
    <Card>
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
              <TableHead>Adherence</TableHead>
              <TableHead>Health Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockPatients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell className="font-medium">
                  <Link
                    href={`/patients/${patient.id}`}
                    className="hover:underline"
                  >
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
                <TableCell>
                  <Badge variant={healthVariant(healthStatusForPatient(patient.id))}>
                    {healthStatusForPatient(patient.id)}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
