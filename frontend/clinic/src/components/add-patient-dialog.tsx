"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2Icon, CopyIcon, PlusIcon, TrashIcon, UserPlusIcon } from "lucide-react"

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
import { Textarea } from "@/components/ui/textarea"
import { createPatient, type CreatePatientResponse, type ExerciseInput } from "@/lib/api"

const emptyExercise: ExerciseInput = {
  name: "",
  targetSets: 3,
  targetReps: 10,
  instructions: "",
}

export function AddPatientDialog() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [condition, setCondition] = useState("")
  const [exercises, setExercises] = useState<ExerciseInput[]>([{ ...emptyExercise }])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [created, setCreated] = useState<CreatePatientResponse | null>(null)

  function resetForm() {
    setName("")
    setEmail("")
    setCondition("")
    setExercises([{ ...emptyExercise }])
    setError(null)
    setCreated(null)
  }

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) {
      resetForm()
      if (created) router.refresh()
    }
  }

  function updateExercise(index: number, patch: Partial<ExerciseInput>) {
    setExercises((prev) =>
      prev.map((ex, i) => (i === index ? { ...ex, ...patch } : ex))
    )
  }

  function addExercise() {
    setExercises((prev) => [...prev, { ...emptyExercise }])
  }

  function removeExercise(index: number) {
    setExercises((prev) => prev.filter((_, i) => i !== index))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const result = await createPatient({
        name,
        email,
        condition,
        exercises: exercises.filter((ex) => ex.name.trim().length > 0),
      })
      setCreated(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create patient")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button />}>
        <UserPlusIcon />
        Add New Patient
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        {created ? (
          <>
            <DialogHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <CheckCircle2Icon className="size-5" />
              </div>
              <DialogTitle>Patient account created</DialogTitle>
              <DialogDescription>
                Share this temporary password with {created.name} — they&apos;ll use it
                with their email to log in.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2">
              <Label>Email</Label>
              <Input readOnly value={created.email} />
              <Label className="mt-2">Temporary Password</Label>
              <div className="flex gap-2">
                <Input readOnly value={created.temporaryPassword} className="font-mono" />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => navigator.clipboard.writeText(created.temporaryPassword)}
                >
                  <CopyIcon />
                </Button>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => handleOpenChange(false)}>Done</Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
              <DialogDescription>
                Create a login for a new patient and assign their therapy.
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-col gap-2">
              <Label htmlFor="patient-name">Name</Label>
              <Input
                id="patient-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="patient-email">Email</Label>
              <Input
                id="patient-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="patient-condition">Condition / Therapy</Label>
              <Input
                id="patient-condition"
                placeholder="e.g. ACL Rehab - Right Knee"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Label>Exercises</Label>
                <Button type="button" variant="outline" size="sm" onClick={addExercise}>
                  <PlusIcon />
                  Add Exercise
                </Button>
              </div>
              {exercises.map((exercise, index) => (
                <div key={index} className="flex flex-col gap-2 rounded-md border p-3">
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Exercise name"
                      value={exercise.name}
                      onChange={(e) => updateExercise(index, { name: e.target.value })}
                    />
                    {exercises.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeExercise(index)}
                      >
                        <TrashIcon />
                      </Button>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <div className="flex flex-1 flex-col gap-1">
                      <Label className="text-xs text-muted-foreground">Target Sets</Label>
                      <Input
                        type="number"
                        min={1}
                        value={exercise.targetSets}
                        onChange={(e) =>
                          updateExercise(index, { targetSets: Number(e.target.value) })
                        }
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <Label className="text-xs text-muted-foreground">Target Reps</Label>
                      <Input
                        type="number"
                        min={1}
                        value={exercise.targetReps}
                        onChange={(e) =>
                          updateExercise(index, { targetReps: Number(e.target.value) })
                        }
                      />
                    </div>
                  </div>
                  <Textarea
                    placeholder="Instructions for the patient"
                    value={exercise.instructions}
                    onChange={(e) =>
                      updateExercise(index, { instructions: e.target.value })
                    }
                    rows={2}
                  />
                </div>
              ))}
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <DialogFooter>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Creating..." : "Create Patient"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
