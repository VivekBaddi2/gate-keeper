const statusLabels = {
  inside: "Inside",
  completed: "Completed",
  pending: "Pending",
};

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default function RecentVisitors({ visitors }) {
  return (
    <section className="dashboard-panel recent-visitors-panel">
      <div className="panel-heading recent-visitors-heading">
        <div>
          <h3>Recent Visitors</h3>
          <p>Latest visitor activity at this facility</p>
        </div>
        <span className="table-count">{visitors.length} recent</span>
      </div>
      <div className="visitor-table-wrap">
        <table className="visitor-table">
          <thead>
            <tr>
              <th scope="col">Visitor</th>
              <th scope="col">Company</th>
              <th scope="col">Purpose</th>
              <th scope="col">Host</th>
              <th scope="col">Entry time</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {visitors.map((visitor) => (
              <tr key={visitor.id}>
                <td>
                  <span className="visitor-name-cell">
                    <span className="visitor-initials" aria-hidden="true">
                      {getInitials(visitor.name)}
                    </span>
                    <span className="visitor-name">{visitor.name}</span>
                  </span>
                </td>
                <td>{visitor.company}</td>
                <td>{visitor.purpose}</td>
                <td>{visitor.host}</td>
                <td className="entry-time">{visitor.entryTime}</td>
                <td>
                  <span className={`status-badge status-${visitor.status}`}>
                    <span aria-hidden="true" />
                    {statusLabels[visitor.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}