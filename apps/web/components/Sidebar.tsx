import Link from "next/link";
import { BarChart3, Bot, BriefcaseBusiness, CalendarCheck, KanbanSquare, MailQuestion, MessageSquareText, Settings, ShieldQuestion } from "lucide-react";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/meeting-prep", label: "Meeting Prep", icon: CalendarCheck },
  { href: "/ask", label: "Ask Knowledgebase", icon: MessageSquareText },
  { href: "/leads", label: "Leads", icon: BriefcaseBusiness },
  { href: "/workflow", label: "Workflow Queue", icon: KanbanSquare },
  { href: "/proposal", label: "Proposal Generator", icon: MailQuestion },
  { href: "/objection", label: "Objection Coach", icon: ShieldQuestion },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 border-r border-slate-200 bg-white px-4 py-5 lg:block">
      <Link href="/dashboard" className="mb-8 flex items-center gap-3 px-2">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 text-white">
          <Bot className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-slate-950">Moksha GTM</p>
          <p className="text-xs text-slate-500">Cognee + Redis Copilot</p>
        </div>
      </Link>
      <nav className="space-y-1">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950">
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

