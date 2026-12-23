"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  ClipboardCheck,
  LayoutDashboard,
  Menu,
  QrCode,
  Settings,
  ShieldCheck,
  UsersRound,
  X,
} from "lucide-react";

const navigationItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Visitors", href: "/visitors", icon: UsersRound },
  { label: "Approvals", href: "/approvals", icon: ClipboardCheck },
  { label: "Gate Passes", href: "/gate-passes", icon: QrCode },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function AppShell({ children }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const currentPage = navigationItems.find((item) => item.href === pathname);
  const pageTitle = currentPage?.label ?? "Overview";

  return (
    <div className={`app-shell${sidebarOpen ? " sidebar-open" : ""}`}>
      <button
        className="sidebar-backdrop"
        type="button"
        aria-label="Close navigation"
        onClick={() => setSidebarOpen(false)}
      />
      <aside className="sidebar" aria-label="Primary navigation">
        <Link
          className="brand"
          href="/dashboard"
          onClick={() => setSidebarOpen(false)}
        >
          <span className="brand-mark">
            <ShieldCheck aria-hidden="true" />
          </span>
          <span>
            <span className="brand-name">GateKeeper</span>
            <span className="brand-caption">VISITOR MANAGEMENT</span>
          </span>
        </Link>

        <p className="sidebar-label">WORKSPACE</p>
        <nav className="sidebar-nav">
          {navigationItems.map(({ label, href, icon: Icon }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                className={`nav-link${isActive ? " active" : ""}`}
                href={href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-status">
          <span className="status-indicator" aria-hidden="true" />
          <div className="status-copy">
            <strong>Tarihal Plant</strong>
            <span>Gatehouse workspace</span>
          </div>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <button
            className="menu-toggle"
            type="button"
            aria-label={sidebarOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((open) => !open)}
          >
            {sidebarOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <div className="topbar-heading">
            <p className="context-label">FACILITY OPERATIONS / {pageTitle.toUpperCase()}</p>
            <h1>{pageTitle}</h1>
          </div>

          <div className="topbar-actions">
            <button
              className="notification-button"
              type="button"
              aria-label="Notifications"
            >
              <Bell aria-hidden="true" />
              <span className="notification-dot" aria-hidden="true" />
            </button>
            <span className="profile-divider" aria-hidden="true" />
            <button className="profile-button" type="button" aria-label="User profile">
              <span className="avatar" aria-hidden="true">GK</span>
              <span className="profile-copy">
                <strong>Security team</strong>
                <span>Gatehouse</span>
              </span>
              <ChevronDown className="profile-chevron" aria-hidden="true" />
            </button>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}