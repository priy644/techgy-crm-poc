"use client"

import * as React from "react"
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Pencil,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  Loader2,
  CheckSquare,
} from "lucide-react"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LEAD_SOURCES, LEAD_STATUSES, type Lead } from "@/lib/types"
import { cn } from "@/lib/utils"
import { LeadFormDialog } from "./lead-form-dialog"
import { DeleteLeadDialog } from "./delete-lead-dialog"
import { BulkActionsToolbar } from "./bulk-actions-toolbar"

interface LeadsTableProps {
  leads: Lead[]
  total: number
  page: number
  totalPages: number
  sortBy: string
  sortOrder: string
  visibleColumns: string[]
  isLoading: boolean
  onPageChange: (page: number) => void
  onSort: (column: string) => void
  onRefresh: () => void
}

function StatusBadge({ status }: { status: string }) {
  const statusDef = LEAD_STATUSES.find((s) => s.value === status)
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        statusDef?.color || "bg-gray-100 text-gray-700 border-gray-200"
      )}
    >
      {statusDef?.label || status}
    </span>
  )
}

function SourceBadge({ source }: { source: string }) {
  const sourceDef = LEAD_SOURCES.find((s) => s.value === source)
  return (
    <Badge variant="outline" className="font-normal text-xs">
      {sourceDef?.label || source}
    </Badge>
  )
}

function SortButton({
  column,
  currentSort,
  currentOrder,
  onSort,
  children,
}: {
  column: string
  currentSort: string
  currentOrder: string
  onSort: (col: string) => void
  children: React.ReactNode
}) {
  const isActive = currentSort === column
  return (
    <button
      onClick={() => onSort(column)}
      className="flex items-center gap-1 hover:text-foreground transition-colors group"
    >
      {children}
      {isActive ? (
        currentOrder === "asc" ? (
          <ArrowUp className="h-3.5 w-3.5" />
        ) : (
          <ArrowDown className="h-3.5 w-3.5" />
        )
      ) : (
        <ArrowUpDown className="h-3.5 w-3.5 opacity-0 group-hover:opacity-50 transition-opacity" />
      )}
    </button>
  )
}

export function LeadsTable({
  leads,
  total,
  page,
  totalPages,
  sortBy,
  sortOrder,
  visibleColumns,
  isLoading,
  onPageChange,
  onSort,
  onRefresh,
}: LeadsTableProps) {
  const [editLead, setEditLead] = React.useState<Lead | null>(null)
  const [deleteLead, setDeleteLead] = React.useState<Lead | null>(null)
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set())

  const show = (col: string) => visibleColumns.includes(col)

  return (
    <>
      <div className="rounded-lg border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40">
                <th className="px-4 py-3 w-[40px]">
                  <Checkbox
                    checked={
                      leads.length > 0 &&
                      leads.every((lead) => selectedIds.has(lead.id))
                    }
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedIds(new Set([...selectedIds, ...leads.map((l) => l.id)]))
                      } else {
                        const next = new Set(selectedIds)
                        leads.forEach((l) => next.delete(l.id))
                        setSelectedIds(next)
                      }
                    }}
                    aria-label="Select all"
                  />
                </th>
                {show("name") && (
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                    <SortButton column="name" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort}>
                      Name
                    </SortButton>
                  </th>
                )}
                {show("email") && (
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                    <SortButton column="email" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort}>
                      Email
                    </SortButton>
                  </th>
                )}
                {show("phone") && (
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Phone</th>
                )}
                {show("company") && (
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                    <SortButton column="company" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort}>
                      Company
                    </SortButton>
                  </th>
                )}
                {show("leadSource") && (
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Lead Source</th>
                )}
                {show("leadStatus") && (
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                )}
                {show("leadOwner") && (
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                    <SortButton column="leadOwner" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort}>
                      Lead Owner
                    </SortButton>
                  </th>
                )}
                {show("updatedAt") && (
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                    <SortButton column="updatedAt" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort}>
                      Last Modified
                    </SortButton>
                  </th>
                )}
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {isLoading ? (
                <tr>
                  <td colSpan={99} className="py-16 text-center">
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Loading leads...
                    </div>
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={99} className="py-16 text-center">
                    <p className="text-muted-foreground">No leads found.</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Try adjusting your filters or add a new lead.
                    </p>
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className={cn(
                      "hover:bg-muted/30 transition-colors",
                      selectedIds.has(lead.id) && "bg-muted/50"
                    )}
                  >
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={selectedIds.has(lead.id)}
                        onCheckedChange={(checked) => {
                          const next = new Set(selectedIds)
                          if (checked) {
                            next.add(lead.id)
                          } else {
                            next.delete(lead.id)
                          }
                          setSelectedIds(next)
                        }}
                        aria-label={`Select ${lead.name}`}
                      />
                    </td>
                    {show("name") && (
                      <td className="px-4 py-3 font-medium">{lead.name}</td>
                    )}
                    {show("email") && (
                      <td className="px-4 py-3 text-muted-foreground">
                        <a
                          href={`mailto:${lead.email}`}
                          className="hover:text-foreground hover:underline transition-colors"
                        >
                          {lead.email}
                        </a>
                      </td>
                    )}
                    {show("phone") && (
                      <td className="px-4 py-3 text-muted-foreground">
                        {lead.phone || "—"}
                      </td>
                    )}
                    {show("company") && (
                      <td className="px-4 py-3 text-muted-foreground">
                        {lead.company || "—"}
                      </td>
                    )}
                    {show("leadSource") && (
                      <td className="px-4 py-3">
                        <SourceBadge source={lead.leadSource} />
                      </td>
                    )}
                    {show("leadStatus") && (
                      <td className="px-4 py-3">
                        <StatusBadge status={lead.leadStatus} />
                      </td>
                    )}
                    {show("leadOwner") && (
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                            {lead.leadOwner.charAt(0)}
                          </div>
                          <span className="text-sm">{lead.leadOwner}</span>
                        </div>
                      </td>
                    )}
                    {show("updatedAt") && (
                      <td className="px-4 py-3 text-muted-foreground text-xs">
                        {format(new Date(lead.updatedAt), "dd MMM yyyy, HH:mm")}
                      </td>
                    )}
                    <td className="px-4 py-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem
                            onClick={() => setEditLead(lead)}
                            className="cursor-pointer"
                          >
                            <Pencil className="mr-2 h-3.5 w-3.5" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => setDeleteLead(lead)}
                            className="cursor-pointer text-destructive focus:text-destructive"
                          >
                            <Trash2 className="mr-2 h-3.5 w-3.5" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t px-4 py-3 bg-muted/20">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {leads.length === 0 ? 0 : (page - 1) * 10 + 1}–{Math.min(page * 10, total)}
            </span>{" "}
            of <span className="font-medium text-foreground">{total}</span> leads
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1 || isLoading}
              className="h-8 w-8 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const p = i + 1
              return (
                <Button
                  key={p}
                  variant={p === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => onPageChange(p)}
                  disabled={isLoading}
                  className="h-8 w-8 p-0 text-xs"
                >
                  {p}
                </Button>
              )
            })}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages || isLoading}
              className="h-8 w-8 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <LeadFormDialog
        open={!!editLead}
        onOpenChange={(o) => !o && setEditLead(null)}
        lead={editLead}
        onSuccess={onRefresh}
      />

      <DeleteLeadDialog
        open={!!deleteLead}
        onOpenChange={(o) => !o && setDeleteLead(null)}
        lead={deleteLead}
        onSuccess={onRefresh}
      />

      <BulkActionsToolbar
        selectedIds={selectedIds}
        onClearSelection={() => setSelectedIds(new Set())}
        onSuccess={() => {
          setSelectedIds(new Set())
          onRefresh()
        }}
      />
    </>
  )
}
