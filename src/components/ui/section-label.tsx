import { cn } from "@/lib/utils"

interface SectionLabelProps {
  children: React.ReactNode
  dark?: boolean
  className?: string
}

export function SectionLabel({ children, dark = false, className }: SectionLabelProps) {
  return (
    <span className={cn("section-label", dark && "section-label-dark", className)}>
      {children}
    </span>
  )
}
