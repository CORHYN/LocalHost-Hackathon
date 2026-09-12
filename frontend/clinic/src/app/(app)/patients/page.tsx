import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PatientsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Patients</CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        Individual patient profiles and submission history are coming soon.
      </CardContent>
    </Card>
  )
}
