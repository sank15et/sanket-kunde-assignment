
export default function SummaryCards({ rows }) {
  const totalUnits = rows.reduce((sum, r) => sum + (Number(r.quantity) || 0), 0);
  const totalAmount = rows.reduce(
    (sum, r) => sum + (Number(r.finalAmount) || 0),
    0
  );

  
  const totalDiscount = 0;

  return (
    <div className="row g-3 mb-3">
      <div className="col-md-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <p className="text-muted mb-1">Total units sold</p>
            <h5 className="mb-0">{totalUnits}</h5>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <p className="text-muted mb-1">Total Amount</p>
            <h5 className="mb-0">₹{totalAmount.toLocaleString()}</h5>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <p className="text-muted mb-1">Total Discount</p>
            <h5 className="mb-0">₹{totalDiscount.toLocaleString()}</h5>
          </div>
        </div>
      </div>
    </div>
  );
}
