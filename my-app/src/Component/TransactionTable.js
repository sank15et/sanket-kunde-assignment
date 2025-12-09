export default function TransactionTable({ rows }) {
  return (
    <div className="table-responsive mt-3">
      <table className="table table-bordered table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>Date</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Total</th>
            <th>Payment</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.date}</td>
              <td>{r.customerName}</td>
              <td>{r.phoneNumber}</td>
              <td>{r.productCategory}</td>
              <td>{r.quantity}</td>
              <td>{r.finalAmount}</td>
              <td>{r.paymentMethod}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
