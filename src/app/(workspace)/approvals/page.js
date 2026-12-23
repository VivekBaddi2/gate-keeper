"use client";

import { useMemo, useState } from "react";
import { Check, ClipboardCheck, Clock3, X } from "lucide-react";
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

export default function ApprovalsPage() {
  const { visitors, resolveApproval } = useVisitorState();
  const [feedback, setFeedback] = useState(null);
  const [processingId, setProcessingId] = useState(null);
  const pendingVisitors = useMemo(
    () => visitors.filter((visitor) => visitor.status === "pending"),
    [visitors],
  );

  function handleDecision(visitor, decision) {
    setProcessingId(visitor.id);
    const result = resolveApproval(visitor.id, decision);

    if (result.success) {
      setFeedback({
        type: "success",
        message:
          decision === "approved"
            ? `${visitor.name} approved. A gate pass token is ready.`
            : `${visitor.name} was rejected. No gate pass was created.`,
      });
    } else {
      setFeedback({ type: "error", message: result.message });
    }

    setProcessingId(null);
  }

  return (
    <div className="approvals-page">
      <div className="approvals-page-heading">
        <div>
          <h2>Approvals</h2>
          <p>Review visitor requests before they arrive at the facility.</p>
        </div>
        <div className="pending-summary">
          <Clock3 aria-hidden="true" />
          <strong>{pendingVisitors.length}</strong>
          <span>pending</span>
        </div>
      </div>

      {feedback && (
        <div
          className={`approval-feedback approval-feedback-${feedback.type}`}
          role={feedback.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          <span className="feedback-indicator" aria-hidden="true" />
          {feedback.message}
        </div>
      )}

      {pendingVisitors.length > 0 ? (
        <section className="approval-requests" aria-label="Pending visitor requests">
          {pendingVisitors.map((visitor) => (
            <article className="approval-request-card" key={visitor.id}>
              <div className="approval-request-main">
                <div className="approval-request-avatar" aria-hidden="true">
                  {visitor.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="approval-request-title">
                  <h3>{visitor.name}</h3>
                  <p>{visitor.company || "Independent visitor"}</p>
                </div>
                <StatusBadge status={visitor.status} />
              </div>

              <dl className="approval-request-details">
                <div><dt>Phone</dt><dd>{visitor.phone || "Not provided"}</dd></div>
                <div><dt>Purpose</dt><dd>{visitor.purpose}</dd></div>
                <div><dt>Host</dt><dd>{visitor.host}</dd></div>
                <div><dt>Requested visit</dt><dd>{formatVisitDate(visitor)}</dd></div>
              </dl>

              <div className="approval-request-actions">
                <button
                  className="reject-action"
                  type="button"
                  disabled={processingId === visitor.id}
                  onClick={() => handleDecision(visitor, "rejected")}
                >
                  <X aria-hidden="true" />
                  Reject
                </button>
                <button
                  className="approve-action"
                  type="button"
                  disabled={processingId === visitor.id}
                  onClick={() => handleDecision(visitor, "approved")}
                >
                  <Check aria-hidden="true" />
                  Approve
                </button>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="approvals-empty dashboard-panel" aria-live="polite">
          <span className="approvals-empty-icon"><ClipboardCheck aria-hidden="true" /></span>
          <h3>All caught up</h3>
          <p>There are no visitors waiting for approval.</p>
        </section>
      )}
    </div>
  );
}