"use client"

import * as React from "react"
import { X, Check, Loader2, User, Tag, Flag } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LEAD_SOURCES, LEAD_STATUSES, LEAD_OWNERS } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

interface BulkActionsToolbarProps {
  selectedIds: Set<string>
  onClearSelection: () => void
  onSuccess: () => void
}

export function BulkActionsToolbar({
  selectedIds,
  onClearSelection,
  onSuccess,
}: BulkActionsToolbarProps) {
  const { toast } = useToast()
  const [isUpdating, setIsUpdating] = React.useState(false)
  const [owners, setOwners] = React.useState<any[]>([])

  React.useEffect(() => {
    fetch("/api/owners")
      .then(res => res.json())
      .then(data => setOwners(data))
      .catch(err => console.error("Failed to fetch owners:", err))
  }, [])

  if (selectedIds.size === 0) return null

  const handleBulkUpdate = async (updates: Record<string, any>) => {
    setIsUpdating(true)
    try {
      const res = await fetch("/api/leads/bulk", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ids: Array.from(selectedIds),
          updates,
        }),
      })

      if (!res.ok) throw new Error("Failed to update leads")

      toast({
        title: "Success",
        description: `Successfully updated ${selectedIds.size} leads.`,
      })
      onSuccess()
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update leads. Please try again.",
      })
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-background border shadow-lg rounded-full px-4 py-2 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center gap-2 pr-2 border-r">
        <span className="bg-primary text-primary-foreground text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
          {selectedIds.size}
        </span>
        <span className="text-sm font-medium">Selected</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 rounded-full"
          onClick={onClearSelection}
        >
          <X className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="flex items-center gap-1 pl-2">
        {/* Update Source */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 gap-1.5" disabled={isUpdating}>
              <Tag className="h-3.5 w-3.5" />
              Source
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Update Lead Source</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {LEAD_SOURCES.map((source) => (
              <DropdownMenuItem
                key={source.value}
                onClick={() => handleBulkUpdate({ leadSource: source.value })}
              >
                {source.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Update Status */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 gap-1.5" disabled={isUpdating}>
              <Flag className="h-3.5 w-3.5" />
              Status
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Update Lead Status</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {LEAD_STATUSES.map((status) => (
              <DropdownMenuItem
                key={status.value}
                onClick={() => handleBulkUpdate({ leadStatus: status.value })}
              >
                {status.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Update Owner */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 gap-1.5" disabled={isUpdating}>
              <User className="h-3.5 w-3.5" />
              Owner
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Update Lead Owner</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {owners.map((owner) => (
              <DropdownMenuItem
                key={owner.id}
                onClick={() => handleBulkUpdate({ leadOwner: `${owner.firstName} ${owner.lastName}` })}
              >
                {owner.firstName} {owner.lastName}
              </DropdownMenuItem>
            ))}
            {owners.length === 0 && (
              <div className="p-2 text-xs text-muted-foreground text-center">
                No owners found.
              </div>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {isUpdating && <Loader2 className="h-4 w-4 animate-spin ml-2 text-muted-foreground" />}
      </div>
    </div>
  )
}
