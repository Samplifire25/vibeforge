"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

export interface ComboboxOption {
    value: string
    label: string
    category?: string
}

interface ComboboxProps {
    options: ComboboxOption[]
    value: string[]
    onChange: (value: string[]) => void
    placeholder?: string
    emptyText?: string
    maxSelections?: number
    allowCustom?: boolean
}

export function MultiSelectCombobox({
    options,
    value,
    onChange,
    placeholder = "Select items...",
    emptyText = "No items found.",
    maxSelections,
    allowCustom = false,
}: ComboboxProps) {
    const [open, setOpen] = React.useState(false)
    const [searchValue, setSearchValue] = React.useState("")

    const handleSelect = (selectedValue: string) => {
        const newValue = value.includes(selectedValue)
            ? value.filter((v) => v !== selectedValue)
            : maxSelections && value.length >= maxSelections
                ? value
                : [...value, selectedValue]

        onChange(newValue)
    }

    const handleCreateCustom = () => {
        if (searchValue && !options.find(opt => opt.value.toLowerCase() === searchValue.toLowerCase())) {
            if (!maxSelections || value.length < maxSelections) {
                onChange([...value, searchValue])
                setSearchValue("")
            }
        }
    }

    const groupedOptions = React.useMemo(() => {
        const groups: Record<string, ComboboxOption[]> = {}
        options.forEach(option => {
            const category = option.category || "Other"
            if (!groups[category]) groups[category] = []
            groups[category].push(option)
        })
        return groups
    }, [options])

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between bg-white/5 border-white/10"
                >
                    {value.length > 0
                        ? `${value.length} selected`
                        : placeholder}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0 bg-black/90 border-white/10">
                <Command className="bg-transparent">
                    <CommandInput
                        placeholder="Search or create..."
                        value={searchValue}
                        onValueChange={setSearchValue}
                    />
                    <CommandList>
                        <CommandEmpty>
                            {allowCustom && searchValue ? (
                                <button
                                    onClick={handleCreateCustom}
                                    className="w-full p-2 text-sm text-left hover:bg-white/10 rounded"
                                >
                                    Create "{searchValue}"
                                </button>
                            ) : (
                                emptyText
                            )}
                        </CommandEmpty>
                        {Object.entries(groupedOptions).map(([category, items]) => (
                            <CommandGroup key={category} heading={category}>
                                {items.map((option) => (
                                    <CommandItem
                                        key={option.value}
                                        value={option.value}
                                        onSelect={() => handleSelect(option.value)}
                                    >
                                        <Check
                                            className={cn(
                                                "mr-2 h-4 w-4",
                                                value.includes(option.value) ? "opacity-100" : "opacity-0"
                                            )}
                                        />
                                        {option.label}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        ))}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}
