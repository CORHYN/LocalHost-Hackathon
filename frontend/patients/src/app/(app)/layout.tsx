import { AppSidebar } from "@/components/app-sidebar"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { fetchMe } from "@/lib/api"
import { requireToken } from "@/lib/auth-server"

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const token = await requireToken()

  let patient = { name: "Patient", clinicName: "Your Clinic" }
  try {
    const me = await fetchMe(token)
    patient = { name: me.name, clinicName: me.clinicName }
  } catch {
    // Fall back to generic labels — the page content shows the real error.
  }

  return (
    <SidebarProvider>
      <AppSidebar patient={patient} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-vertical:h-4 data-vertical:self-auto"
            />
            <span className="text-sm font-medium">PhysioTrack</span>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
