"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Loader2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { LEAD_SOURCES, LEAD_STATUSES, type Lead, type Owner } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  company: z.string().optional(),
  leadSource: z.string().min(1, "Lead source is required"),
  leadStatus: z.string().min(1, "Lead status is required"),
  leadOwner: z.string().min(1, "Lead owner is required"),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

interface LeadFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead?: Lead | null
  onSuccess: () => void
}

export function LeadFormDialog({
  open,
  onOpenChange,
  lead,
  onSuccess,
}: LeadFormDialogProps) {
  const [owners, setOwners] = React.useState<Owner[]>([])

  React.useEffect(() => {
    if (open) {
      fetch("/api/owners")
        .then(res => res.json())
        .then(data => setOwners(data))
        .catch(err => console.error("Failed to fetch owners:", err))
    }
  }, [open])

  const { toast } = useToast()
  const isEditing = !!lead

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      leadSource: "",
      leadStatus: "NEW_LEAD",
      leadOwner: "",
      notes: "",
    },
  })

  React.useEffect(() => {
    if (open) {
      if (lead) {
        reset({
          name: lead.name,
          email: lead.email,
          phone: lead.phone || "",
          company: lead.company || "",
          leadSource: lead.leadSource,
          leadStatus: lead.leadStatus,
          leadOwner: lead.leadOwner,
          notes: lead.notes || "",
        })
      } else {
        reset({
          name: "",
          email: "",
          phone: "",
          company: "",
          leadSource: "",
          leadStatus: "NEW_LEAD",
          leadOwner: "",
          notes: "",
        })
      }
    }
  }, [open, lead, reset])

  const onSubmit = async (data: FormData) => {
    try {
      const url = isEditing ? `/api/leads/${lead.id}` : "/api/leads"
      const method = isEditing ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Something went wrong")
      }

      toast({
        title: isEditing ? "Lead updated" : "Lead created",
        description: isEditing
          ? "The lead has been updated successfully."
          : "New lead has been added to your pipeline.",
      })
      onSuccess()
      onOpenChange(false)
    } catch (err: unknown) {
      toast({
        variant: "destructive",
        title: "Error",
        description: err instanceof Error ? err.message : "An error occurred",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {isEditing ? "Edit Lead" : "Add New Lead"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input id="name" placeholder="John Doe" {...register("name")} />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                placeholder="+91 98765 43210"
                {...register("phone")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                placeholder="Acme Corp"
                {...register("company")}
              />
            </div>

            <div className="space-y-1.5">
              <Label>
                Lead Source <span className="text-destructive">*</span>
              </Label>
              <Select
                value={watch("leadSource")}
                onValueChange={(v) => setValue("leadSource", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent>
                  {LEAD_SOURCES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.leadSource && (
                <p className="text-xs text-destructive">
                  {errors.leadSource.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>
                Lead Status <span className="text-destructive">*</span>
              </Label>
              <Select
                value={watch("leadStatus")}
                onValueChange={(v) => setValue("leadStatus", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {LEAD_STATUSES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.leadStatus && (
                <p className="text-xs text-destructive">
                  {errors.leadStatus.message}
                </p>
              )}
            </div>

            <div className="col-span-2 space-y-1.5">
              <Label>
                Lead Owner <span className="text-destructive">*</span>
              </Label>
              <Select
                value={watch("leadOwner")}
                onValueChange={(v) => setValue("leadOwner", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Assign to..." />
                </SelectTrigger>
                <SelectContent>
                  {owners.map((owner) => (
                    <SelectItem key={owner.id} value={`${owner.firstName} ${owner.lastName}`}>
                      {owner.firstName} {owner.lastName}
                    </SelectItem>
                  ))}
                  {owners.length === 0 && (
                    <div className="p-2 text-xs text-muted-foreground text-center">
                      No owners found. Add them in the Owners Dashboard.
                    </div>
                  )}
                </SelectContent>
              </Select>
              {errors.leadOwner && (
                <p className="text-xs text-destructive">
                  {errors.leadOwner.message}
                </p>
              )}
            </div>

            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="notes">Notes</Label>
              <textarea
                id="notes"
                placeholder="Add any notes about this lead..."
                rows={3}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                {...register("notes")}
              />
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEditing ? "Update Lead" : "Create Lead"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
