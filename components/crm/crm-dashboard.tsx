"use client"

import * as React from "react"
import { Search, Plus, RefreshCw, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MultiSelectFilter } from "@/components/crm/multi-select-filter"
import { ColumnToggle } from "@/components/crm/column-toggle"
import { LeadsTable } from "@/components/crm/leads-table"
import { LeadFormDialog } from "@/components/crm/lead-form-dialog"
import { StatsCards } from "@/components/crm/stats-cards"
import { LEAD_SOURCES, LEAD_STATUSES, TABLE_COLUMNS, type Lead, type Owner } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

interface LeadsResponse {
  data: Lead[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export function CRMDashboard() {
  const { toast } = useToast()

  // Filters
  const [search, setSearch] = React.useState("")
  const [debouncedSearch, setDebouncedSearch] = React.useState("")
  const [selectedSources, setSelectedSources] = React.useState<string[]>([])
  const [selectedStatuses, setSelectedStatuses] = React.useState<string[]>([])
  const [selectedOwners, setSelectedOwners] = React.useState<string[]>([])

  // Table
  const [visibleColumns, setVisibleColumns] = React.useState<string[]>(
    TABLE_COLUMNS.map((c) => c.id)
  )
  const [page, setPage] = React.useState(1)
  const [sortBy, setSortBy] = React.useState("updatedAt")
  const [sortOrder, setSortOrder] = React.useState("desc")

  // Data
  const [data, setData] = React.useState<LeadsResponse | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [showAddDialog, setShowAddDialog] = React.useState(false)

  // Stats
  const [stats, setStats] = React.useState({ interested: 0, qualified: 0, closedWon: 0, total: 0 })

  // Debounce search
  React.useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(t)
  }, [search])

  // Reset page on filter change
  React.useEffect(() => {
    setPage(1)
  }, [debouncedSearch, selectedSources, selectedStatuses, selectedOwners])

  const [owners, setOwners] = React.useState<Owner[]>([])

  const fetchLeads = React.useCallback(async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      if (debouncedSearch) params.set("search", debouncedSearch)
      selectedSources.forEach((s) => params.append("leadSource", s))
      selectedStatuses.forEach((s) => params.append("leadStatus", s))
      selectedOwners.forEach((s) => params.append("leadOwner", s))
      params.set("page", String(page))
      params.set("limit", "10")
      params.set("sortBy", sortBy)
      params.set("sortOrder", sortOrder)

      const res = await fetch(`/api/leads?${params.toString()}`)
      if (!res.ok) throw new Error("Failed to fetch")
      const json: LeadsResponse = await res.json()
      setData(json)
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Failed to load leads." })
    } finally {
      setIsLoading(false)
    }
  }, [debouncedSearch, selectedSources, selectedStatuses, selectedOwners, page, sortBy, sortOrder, toast])

  const fetchStats = React.useCallback(async () => {
    try {
      const [totalRes, intRes, qualRes, cwRes] = await Promise.all([
        fetch("/api/leads?limit=1"),
        fetch("/api/leads?leadStatus=INTERESTED_CV&limit=1"),
        fetch("/api/leads?leadStatus=PROSPECT&limit=1"),
        fetch("/api/leads?leadStatus=BOOKING_DONE&limit=1"),
      ])
      const [total, int_, qual, cw] = await Promise.all([
        totalRes.json(),
        intRes.json(),
        qualRes.json(),
        cwRes.json(),
      ])
      setStats({
        total: total.meta?.total || 0,
        interested: int_.meta?.total || 0,
        qualified: qual.meta?.total || 0,
        closedWon: cw.meta?.total || 0,
      })
    } catch {
      // ignore stats error
    }
  }, [])

  const fetchOwners = React.useCallback(async () => {
    try {
      const res = await fetch("/api/owners")
      if (!res.ok) throw new Error("Failed to fetch owners")
      const data = await res.json()
      setOwners(data)
    } catch (err) {
      console.error("Error fetching owners:", err)
    }
  }, [])

  React.useEffect(() => {
    fetchLeads()
  }, [fetchLeads])

  React.useEffect(() => {
    fetchStats()
  }, [fetchStats])

  React.useEffect(() => {
    fetchOwners()
  }, [fetchOwners])

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(column)
      setSortOrder("asc")
    }
  }

  const handleRefresh = () => {
    fetchLeads()
    fetchStats()
  }

  const hasFilters =
    debouncedSearch ||
    selectedSources.length > 0 ||
    selectedStatuses.length > 0 ||
    selectedOwners.length > 0

  const clearAllFilters = () => {
    setSearch("")
    setSelectedSources([])
    setSelectedStatuses([])
    setSelectedOwners([])
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="max-w-screen-2xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center">
              <span className="text-xs font-bold text-primary-foreground">C</span>
            </div>
            <span className="font-semibold text-sm">CRM Dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/owners">Manage Owners</Link>
            </Button>
            <Button size="sm" onClick={() => setShowAddDialog(true)}>
              <Plus className="mr-1.5 h-4 w-4" />
              Add Lead
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-6 py-6 space-y-6">
        {/* Stats */}
        <StatsCards
          total={stats.total}
          interested={stats.interested}
          qualified={stats.qualified}
          closedWon={stats.closedWon}
        />

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Multi-select filters */}
          <MultiSelectFilter
            title="Lead Source"
            options={LEAD_SOURCES}
            selected={selectedSources}
            onChange={setSelectedSources}
          />
          <MultiSelectFilter
            title="Status"
            options={LEAD_STATUSES}
            selected={selectedStatuses}
            onChange={setSelectedStatuses}
          />
          <MultiSelectFilter
            title="Owner"
            options={owners.map((o) => ({ value: `${o.firstName} ${o.lastName}`, label: `${o.firstName} ${o.lastName}` }))}
            selected={selectedOwners}
            onChange={setSelectedOwners}
          />

          {/* Clear all filters */}
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="h-9 text-muted-foreground hover:text-foreground gap-1"
            >
              <X className="h-3.5 w-3.5" />
              Clear all
            </Button>
          )}

          <div className="flex-1" />

          {/* Refresh + Column Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            className="h-9 w-9 p-0"
            disabled={isLoading}
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
          <ColumnToggle
            visibleColumns={visibleColumns}
            onChange={setVisibleColumns}
          />
        </div>

        {/* Table */}
        <LeadsTable
          leads={data?.data || []}
          total={data?.meta.total || 0}
          page={page}
          totalPages={data?.meta.totalPages || 1}
          sortBy={sortBy}
          sortOrder={sortOrder}
          visibleColumns={visibleColumns}
          isLoading={isLoading}
          onPageChange={setPage}
          onSort={handleSort}
          onRefresh={handleRefresh}
        />
      </main>

      {/* Add Lead Dialog */}
      <LeadFormDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onSuccess={() => {
          handleRefresh()
          setShowAddDialog(false)
        }}
      />
    </div>
  )
}
