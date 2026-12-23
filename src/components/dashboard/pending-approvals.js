import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";

export default function PendingApprovals({ visitors }) {
  return (
    <section className="dashboard-panel approvals-panel">
      <div className="panel-heading approvals-heading">
        <div>
          <h3>Pending Approvals</h3>
          <p>Visitors awaiting review</p>
        </div>
        <span className="approval-count">{visitors.length}</span>
      </div>
      <div className="approval-list">
        {visitors.map((visitor) => (
          <div className="approval-item" key={visitor.id}>
            <span className="approval-avatar" aria-hidden="true">
              {visitor.name
                .split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")}
            </span>
            <div className="approval-visitor">
              <strong>{visitor.name}</strong>
              <span>{visitor.company}</span>
            </div>
            <span className="approval-time">
              <Clock3 aria-hidden="true" />
              {visitor.entryTime}
            </span>
          </div>
        ))}
      </div>
      <Link className="approval-link" href="/approvals">
        View all approvals
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </section>
  );
}