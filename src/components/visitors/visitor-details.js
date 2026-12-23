import { X } from "lucide-react";
import StatusBadge from "@/components/visitors/status-badge";

function formatVisitDate(visitor) {
  if (!visitor.visitDate) {
    if (visitor.visitDay === "today") return "Today";
    if (visitor.visitDay === "yesterday") return "Yesterday";
    return "Not set";
  }

  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${visitor.visitDate}T00:00:00`));
}

function formatTimestamp(timestamp, fallback = "Not recorded") {
  if (!timestamp) return fallback;

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(timestamp));
}

export default function VisitorDetails({ visitor, onClose }) {
  return (
    <div className="visitor-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="visitor-modal visitor-details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="visitor-details-title"
      >
        <div className="visitor-modal-header">
          <div>
            <p className="modal-eyebrow">VISITOR RECORD</p>
            <h2 id="visitor-details-title">{visitor.name}</h2>
          </div>
          <button
            className="modal-close-button"
            type="button"
            aria-label="Close visitor details"
            onClick={onClose}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="visitor-detail-status">
          <StatusBadge status={visitor.status} />
          <span>{visitor.company || "Independent visitor"}</span>
        </div>
        <dl className="visitor-details-grid">
          <div><dt>Visitor ID</dt><dd>{visitor.id}</dd></div>
          <div><dt>Phone number</dt><dd>{visitor.phone || "Not provided"}</dd></div>
          <div><dt>Purpose</dt><dd>{visitor.purpose}</dd></div>
          <div><dt>Host</dt><dd>{visitor.host}</dd></div>
          <div><dt>Expected visit date</dt><dd>{formatVisitDate(visitor)}</dd></div>
          <div><dt>Check-in time</dt><dd>{formatTimestamp(visitor.checkInTime, visitor.entryTime)}</dd></div>
          <div><dt>Check-out time</dt><dd>{formatTimestamp(visitor.checkOutTime)}</dd></div>
        </dl>
        <div className="visitor-details-actions">
          <button className="secondary-action" type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </section>
    </div>
  );
}