export default function SettingsPage() {
  return (
    <div className="settings-page">
      <div className="settings-page-heading">
        <div>
          <h2>Settings</h2>
          <p>Workspace information and prototype configuration.</p>
        </div>
      </div>

      <section className="settings-panel dashboard-panel" aria-label="Facility settings">
        <dl className="settings-grid">
          <div><dt>Facility</dt><dd>Tarihal Plant</dd></div>
          <div><dt>Workspace</dt><dd>Gatehouse</dd></div>
          <div><dt>Persistence</dt><dd>Browser localStorage</dd></div>
          <div><dt>Storage key</dt><dd><code>gatekeeper.visitors.v1</code></dd></div>
        </dl>
      </section>
    </div>
  );
}