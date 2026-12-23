import { ArrowDownToLine, ArrowUpFromLine, Eye } from "lucide-react";
import StatusBadge from "@/components/visitors/status-badge";

function formatVisitorId(id) {
  if (id.length > 12) return id.slice(0, 8).toUpperCase();
  return id.replace(/^v-/i, "VIS-").toUpperCase();
}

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

export default function VisitorTable({
  visitors,
  onSelectVisitor,
  onCheckIn,
  onCheckOut,
}) {
  if (visitors.length === 0) {
    return (
      <div className="visitor-empty-state">
        <p>No visitors match your search.</p>
        <span>Try a different name, company, or status.</span>
      </div>
    );
  }

  return (
    <div className="visitor-table-wrap">
      <table className="visitor-table management-table">
        <thead>
          <tr>
            <th scope="col">Visitor ID</th>
            <th scope="col">Name</th>
            <th scope="col">Company</th>
            <th scope="col">Purpose</th>
            <th scope="col">Host</th>
            <th scope="col">Visit date</th>
            <th scope="col">Status</th>
            <th scope="col"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {visitors.map((visitor) => (
            <tr key={visitor.id}>
              <td className="visitor-id-cell">{formatVisitorId(visitor.id)}</td>
              <td>
                <button
                  className="visitor-name-button"
                  type="button"
                  onClick={() => onSelectVisitor(visitor)}
                >
                  {visitor.name}
                </button>
              </td>
              <td>{visitor.company || "—"}</td>
              <td>{visitor.purpose}</td>
              <td>{visitor.host}</td>
              <td>{formatVisitDate(visitor)}</td>
              <td><StatusBadge status={visitor.status} /></td>
              <td>
                <div className="visitor-row-actions">
                  {visitor.status === "approved" && (
                    <button
                      className="visitor-row-action visitor-check-in"
                      type="button"
                      onClick={() => onCheckIn(visitor)}
                    >
                      <ArrowDownToLine aria-hidden="true" />
                      Check In
                    </button>
                  )}
                  {visitor.status === "inside" && (
                    <button
                      className="visitor-row-action visitor-check-out"
                      type="button"
                      onClick={() => onCheckOut(visitor)}
                    >
                      <ArrowUpFromLine aria-hidden="true" />
                      Check Out
                    </button>
                  )}
                  {visitor.status === "completed" && (
                    <span className="visitor-action-complete">Visit complete</span>
                  )}
                  <button
                    className="table-icon-button"
                    type="button"
                    aria-label={`View details for ${visitor.name}`}
                    title="View details"
                    onClick={() => onSelectVisitor(visitor)}
                  >
                    <Eye aria-hidden="true" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}