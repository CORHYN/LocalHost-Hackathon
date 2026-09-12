import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ReportsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Reports</CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        Clinic-wide progress and adherence reports are coming soon.
      </CardContent>
    </Card>
  )
}
