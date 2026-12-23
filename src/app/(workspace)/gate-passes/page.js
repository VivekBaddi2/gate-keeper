"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, QrCode, TicketCheck } from "lucide-react";
import GatePassModal from "@/components/gate-passes/gate-pass-modal";
import StatusBadge from "@/components/visitors/status-badge";
import { useVisitorState } from "@/context/visitor-context";

function formatVisitDate(visitor) {
  if (!visitor.visitDate) {
    if (visitor.visitDay === "today") return "Today";
    if (visitor.visitDay === "yesterday") return "Yesterday";
    return "Not set";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${visitor.visitDate}T00:00:00`));
}

export default function GatePassesPage() {
  const { visitors } = useVisitorState();
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const gatePassVisitors = useMemo(
    () =>
      visitors.filter(
        (visitor) =>
          ["approved", "inside", "completed"].includes(visitor.status) &&
          Boolean(visitor.qrToken),
      ),
    [visitors],
  );

  return (
    <div className="gate-passes-page">
      <div className="gate-passes-page-heading">
        <div>
          <h2>Gate Passes</h2>
          <p>Digital entry passes for approved facility visitors.</p>
        </div>
        <div className="gate-pass-total">
          <QrCode aria-hidden="true" />
          <strong>{gatePassVisitors.length}</strong>
          <span>{gatePassVisitors.length === 1 ? "pass" : "passes"}</span>
        </div>
      </div>

      {gatePassVisitors.length > 0 ? (
        <section className="gate-pass-list" aria-label="Available visitor passes">
          {gatePassVisitors.map((visitor) => (
            <article className="gate-pass-list-item dashboard-panel" key={visitor.id}>
              <span className="gate-pass-list-icon"><TicketCheck aria-hidden="true" /></span>
              <div className="gate-pass-list-visitor">
                <h3>{visitor.name}</h3>
                <p>{visitor.company || "Independent visitor"}</p>
              </div>
              <div className="gate-pass-list-date">
                <span>Visit date</span>
                <strong>{formatVisitDate(visitor)}</strong>
              </div>
              <StatusBadge status={visitor.status} />
              <button
                className="view-gate-pass-button"
                type="button"
                onClick={() => setSelectedVisitor(visitor)}
              >
                <QrCode aria-hidden="true" />
                View pass
              </button>
            </article>
          ))}
        </section>
      ) : (
        <section className="gate-pass-empty dashboard-panel" aria-live="polite">
          <span className="gate-pass-empty-icon"><BadgeCheck aria-hidden="true" /></span>
          <h3>No gate passes available</h3>
          <p>Passes appear here after a visitor is approved and issued a QR token.</p>
        </section>
      )}

      {selectedVisitor && (
        <GatePassModal
          visitor={selectedVisitor}
          onClose={() => setSelectedVisitor(null)}
        />
      )}
    </div>
  );
}