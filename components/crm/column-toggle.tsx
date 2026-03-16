"use client"

import * as React from "react"
import { Settings2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { TABLE_COLUMNS } from "@/lib/types"

interface ColumnToggleProps {
  visibleColumns: string[]
  onChange: (columns: string[]) => void
}

export function ColumnToggle({ visibleColumns, onChange }: ColumnToggleProps) {
  const toggle = (columnId: string) => {
    if (visibleColumns.includes(columnId)) {
      onChange(visibleColumns.filter((c) => c !== columnId))
    } else {
      onChange([...visibleColumns, columnId])
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 gap-1.5">
          <Settings2 className="h-3.5 w-3.5" />
          Columns
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-48 p-0" align="end">
        <div className="p-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-1.5">
            Toggle Columns
          </p>
          <div className="mt-1 space-y-0.5">
            {TABLE_COLUMNS.map((col) => (
              <div
                key={col.id}
                className="flex items-center gap-2 rounded-sm px-2 py-1.5 hover:bg-accent cursor-pointer"
                onClick={() => !col.required && toggle(col.id)}
              >
                <Checkbox
                  id={col.id}
                  checked={visibleColumns.includes(col.id)}
                  disabled={col.required}
                  onCheckedChange={() => !col.required && toggle(col.id)}
                />
                <Label
                  htmlFor={col.id}
                  className={`text-sm cursor-pointer ${col.required ? "text-muted-foreground" : ""}`}
                >
                  {col.label}
                  {col.required && (
                    <span className="ml-1 text-xs text-muted-foreground">(req)</span>
                  )}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
