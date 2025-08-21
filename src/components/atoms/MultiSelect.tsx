'use client'

import { useState } from "react"
import { Check, ChevronsUpDown, X } from "lucide-react"
import { Command, CommandGroup, CommandItem } from "@/components/atoms/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/atoms/popover"
import { Button } from "@/components/atoms/button"
import { Badge } from "@/components/atoms/badge"
import { Label } from "@/components/atoms/label"
import { cn } from "@/lib/utils"

const options = [
  { label: "X-Ray", value: "xray" },
  { label: "Blood Test", value: "blood_test" },
  { label: "Covid Test", value: "covid_test" },
]

type MultiSelectProps = {
  value: string[]
  onChange: (value: string[]) => void
}

export function MultiSelectShadcn({ value, onChange }: MultiSelectProps) {
  const [open, setOpen] = useState(false)

  const handleSelect = (val: string) => {
    const updated = value.includes(val)
      ? value.filter(v => v !== val)
      : [...value, val]
    onChange(updated)
  }

  const remove = (val: string) => {
    onChange(value.filter(v => v !== val))
  }

  return (
    <div className="w-full">
      <Label className="mb-1 block">Test Report’s</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-full justify-between text-sm font-normal">
            {value.length > 0 ? `${value.length} selected` : "Select Test Reports"}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0">
          <Command>
            <CommandGroup>
              {options.map(item => (
                <CommandItem key={item.value} onSelect={() => handleSelect(item.value)}>
                  <div className={cn(
                    "mr-2 h-4 w-4 rounded-sm border",
                    value.includes(item.value)
                      ? "bg-primary text-primary-foreground"
                      : "bg-transparent"
                  )} />
                  {item.label}
                  {value.includes(item.value) && <Check className="ml-auto h-4 w-4" />}
                </CommandItem>
              ))}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>

      <div className="flex flex-wrap gap-2 mt-2">
        {value.map(val => {
          const label = options.find(o => o.value === val)?.label
          return (
            <Badge key={val} className="flex items-center gap-1" variant="secondary">
              {label}
              <X className="h-3 w-3 cursor-pointer" onClick={() => remove(val)} />
            </Badge>
          )
        })}
      </div>
    </div>
  )
}
