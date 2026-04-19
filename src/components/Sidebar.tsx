"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Bot, 
  GitMerge, 
  SendIcon, 
  DollarSign, 
  Users, 
  BarChart3, 
  TrendingUp, 
  Smartphone, 
  UsersIcon, 
  Briefcase 
} from "lucide-react";
import "./layout.css";

const routes = [
  { path: "/dashboard", name: "Dashboard", icon: LayoutDashboard },
  { path: "/automation", name: "Automation", icon: MessageSquare },
  { path: "/ai", name: "AI Features", icon: Bot },
  { path: "/flows", name: "Flow Builder", icon: GitMerge },
  { path: "/messaging", name: "Messaging", icon: SendIcon },
  { path: "/monetization", name: "Monetization", icon: DollarSign },
  { path: "/leads", name: "Leads Base", icon: Users },
  { path: "/analytics", name: "Analytics", icon: BarChart3 },
  { path: "/growth", name: "Growth Tools", icon: TrendingUp },
  { path: "/platforms", name: "Platforms", icon: Smartphone },
  { path: "/team", name: "Team Inbox", icon: UsersIcon },
  { path: "/creator-tools", name: "Creator Tools", icon: Briefcase },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar glass">
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon"></div>
          <h2>CreatorAI</h2>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {routes.map((route) => {
            const isActive = pathname.startsWith(route.path);
            const Icon = route.icon;
            return (
              <li key={route.path}>
                <Link href={route.path} className={`sidebar-link ${isActive ? 'active' : ''}`}>
                  <Icon size={20} className="icon" />
                  <span>{route.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <div className="plan-badge">
          <span>Pro Plan</span>
          <div className="pulse-dot"></div>
        </div>
      </div>
    </aside>
  );
}
