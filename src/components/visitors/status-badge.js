const statusLabels = {
  inside: "Inside",
  completed: "Completed",
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

export default function StatusBadge({ status }) {
  const label = statusLabels[status] ?? "Unknown";

  return (
    <span className={`status-badge status-${status}`}>
      <span aria-hidden="true" />
      {label}
    </span>
  );
}