"use client";

import { useEffect } from "react";
import { Printer, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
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

export default function GatePassModal({ visitor, onClose }) {
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div
      className="gate-pass-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="gate-pass-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-pass-dialog-title"
      >
        <div className="gate-pass-modal-actions">
          <div>
            <p className="modal-eyebrow">DIGITAL VISITOR PASS</p>
            <h2 id="gate-pass-dialog-title">Gate pass</h2>
          </div>
          <div className="gate-pass-toolbar-buttons">
            <button
              className="print-pass-button"
              type="button"
              onClick={() => window.print()}
            >
              <Printer aria-hidden="true" />
              Print pass
            </button>
            <button
              className="modal-close-button"
              type="button"
              aria-label="Close gate pass"
              onClick={onClose}
            >
              <X aria-hidden="true" />
            </button>
          </div>
        </div>

        <article className="gate-pass-print-area">
          <header className="gate-pass-brand-bar">
            <span className="gate-pass-brand-mark"><span>G</span></span>
            <div className="gate-pass-brand-copy">
              <strong>GateKeeper</strong>
              <span>VISITOR ACCESS PASS</span>
            </div>
            <span className="gate-pass-approval-mark"><StatusBadge status={visitor.status} /></span>
          </header>

          <div className="gate-pass-visitor">
            <p className="gate-pass-label">VISITOR</p>
            <h3>{visitor.name}</h3>
            <p className="gate-pass-company">{visitor.company || "Independent visitor"}</p>
          </div>

          <div className="gate-pass-fields">
            <div className="gate-pass-field gate-pass-id">
              <span>VISITOR ID</span>
              <strong>{visitor.id}</strong>
            </div>
            <div className="gate-pass-field">
              <span>PURPOSE</span>
              <strong>{visitor.purpose}</strong>
            </div>
            <div className="gate-pass-field">
              <span>HOST</span>
              <strong>{visitor.host}</strong>
            </div>
            <div className="gate-pass-field">
              <span>VISIT DATE</span>
              <strong>{formatVisitDate(visitor)}</strong>
            </div>
          </div>

          <div className="gate-pass-qr-section">
            <div className="gate-pass-qr-frame">
              <QRCodeSVG
                value={visitor.qrToken}
                size={148}
                level="M"
                includeMargin
                title="Visitor pass QR code"
              />
            </div>
            <p>GATE ACCESS TOKEN</p>
          </div>

          <footer className="gate-pass-footer">
            <span>Tarihal Plant · Gatehouse</span>
            <span>Present at security on arrival</span>
          </footer>
        </article>
      </section>
    </div>
  );
}