// src/Component/Sidebar.js
export default function Sidebar() {
  return (
    <div
      className="d-flex flex-column text-white bg-dark vh-120"
      style={{ width: "230px" }}
    >
      <div className="p-3 border-bottom">
        <h5 className="mb-0">Vault</h5>
        <small className="text-muted">Anurag Yadav</small>
      </div>

      <div className="flex-grow-1 p-3">
        <p className="text-uppercase small text-muted mb-1">Main</p>
        <ul className="list-unstyled">
          <li className="mb-2"><span>Dashboard</span></li>
          <li className="mb-2"><span>Nexus</span></li>
          <li className="mb-3"><span>Intake</span></li>
        </ul>

        <p className="text-uppercase small text-muted mb-1">Services</p>
        <ul className="list-unstyled">
          <li className="mb-1">Pre-active</li>
          <li className="mb-1">Active</li>
          <li className="mb-1">Blocked</li>
          <li className="mb-3">Closed</li>
        </ul>

        <p className="text-uppercase small text-muted mb-1">Invoices</p>
        <ul className="list-unstyled">
          <li className="mb-1">Proforma Invoices</li>
          <li className="mb-1">Final Invoices</li>
        </ul>
      </div>

      <div className="p-3 border-top small text-muted">
        Page 1
      </div>
    </div>
  );
}
