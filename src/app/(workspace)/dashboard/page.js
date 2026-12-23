"use client";

import {
  BadgeCheck,
  Clock3,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";
import KpiCard from "@/components/dashboard/kpi-card";
import PendingApprovals from "@/components/dashboard/pending-approvals";
import RecentVisitors from "@/components/dashboard/recent-visitors";
import VisitorActivityChart from "@/components/dashboard/visitor-activity-chart";
import { useVisitorState } from "@/context/visitor-context";
import { buildVisitorActivity } from "@/lib/visitor-activity";

export default function DashboardPage() {
  const { visitors } = useVisitorState();
  const visitorActivity = buildVisitorActivity(visitors);
  const todayVisitors = visitors.filter((visitor) => visitor.visitDay === "today");
  const currentlyInside = todayVisitors.filter(
    (visitor) => visitor.status === "inside",
  ).length;
  const pendingApprovals = visitors.filter(
    (visitor) => visitor.status === "pending",
  );
  const completedVisits = todayVisitors.filter(
    (visitor) => visitor.status === "completed",
  ).length;

  const metrics = [
    {
      label: "Total Visitors Today",
      value: todayVisitors.length,
      note: "Visits logged today",
      icon: UsersRound,
      tone: "teal",
    },
    {
      label: "Currently Inside",
      value: currentlyInside,
      note: "On site right now",
      icon: UserRoundCheck,
      tone: "blue",
    },
    {
      label: "Pending Approvals",
      value: pendingApprovals.length,
      note: "Awaiting review",
      icon: Clock3,
      tone: "amber",
    },
    {
      label: "Completed Visits",
      value: completedVisits,
      note: "Checked out today",
      icon: BadgeCheck,
      tone: "green",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-intro">
        <div>
          <p className="dashboard-eyebrow">TARIHAL PLANT · GATEHOUSE</p>
          <h2>Welcome to GateKeeper</h2>
          <p className="dashboard-subtitle">
            Visitor activity and facility access at a glance.
          </p>
        </div>
        <div className="today-indicator">
          <span className="today-dot" aria-hidden="true" />
          Today&apos;s overview
        </div>
      </div>

      <section className="kpi-grid" aria-label="Visitor statistics">
        {metrics.map((metric) => (
          <KpiCard key={metric.label} {...metric} />
        ))}
      </section>

      <div className="dashboard-middle-grid">
        <VisitorActivityChart data={visitorActivity} />
        <PendingApprovals visitors={pendingApprovals} />
      </div>

      <RecentVisitors visitors={visitors.slice(0, 7)} />
    </div>
  );
}