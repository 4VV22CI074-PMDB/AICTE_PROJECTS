"use client"

import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  MessageSquare, 
  Bell, 
  Settings, 
  GraduationCap,
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
  activeItem: string
  onItemClick: (item: string) => void
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "queries", label: "Student Queries", icon: MessageSquare },
  { id: "notices", label: "Notices", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
]

export function Sidebar({ isCollapsed, onToggle, activeItem, onItemClick }: SidebarProps) {
  return (
    <aside
      className={cn(
        "glass-strong flex flex-col h-full border-r border-border/20 transition-all duration-300",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo Section */}
      <div className="flex items-center gap-3 p-4 border-b border-border/20">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-primary/80 to-accent shadow-lg shadow-primary/30">
          <GraduationCap className="h-5 w-5 text-primary-foreground" />
        </div>
        {!isCollapsed && (
          <div className="flex flex-col overflow-hidden">
            <span className="font-semibold text-foreground truncate">Smart Campus</span>
            <span className="text-xs text-muted-foreground truncate">AI Assistant</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.id
          return (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => onItemClick(item.id)}
              className={cn(
                "w-full justify-start gap-3 h-11 rounded-xl transition-all duration-200",
                isCollapsed && "justify-center px-0",
                isActive 
                  ? "bg-primary/15 text-primary border border-primary/20 shadow-sm shadow-primary/10" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              <Icon className={cn("h-5 w-5 shrink-0", isActive && "text-primary")} />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </Button>
          )
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-3 border-t border-border/20">
        <Button
          variant="ghost"
          onClick={onToggle}
          className={cn(
            "w-full h-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50",
            isCollapsed ? "justify-center px-0" : "justify-start gap-3"
          )}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span className="text-sm">Collapse</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  )
}
