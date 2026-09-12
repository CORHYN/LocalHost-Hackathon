import Link from "next/link"

import { AddPatientDialog } from "@/components/add-patient-dialog"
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
import {
  fetchPatients,
  statusLabel,
  type AdherenceStatus,
  type HealthStatus,
} from "@/lib/api"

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

export default async function PatientsPage() {
  let patients
  try {
    patients = await fetchPatients()
  } catch {
    return (
      <Card>
        <CardContent className="pt-6 text-muted-foreground">
          Couldn&apos;t reach the backend — make sure the API is running on{" "}
          <code>localhost:8000</code>.
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Patients</CardTitle>
        <AddPatientDialog />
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
            {patients.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground">
                  No patients yet — add one to get started.
                </TableCell>
              </TableRow>
            )}
            {patients.map((patient) => (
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
                  {patient.lastSubmission ?? "—"}
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant(patient.status)}>
                    {statusLabel[patient.status]}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={healthVariant(patient.healthStatus)}>
                    {patient.healthStatus}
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
