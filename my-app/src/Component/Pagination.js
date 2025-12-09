export default function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="d-flex align-items-center gap-3 mt-3">

      {/* PREVIOUS BUTTON */}
      <button
        className="btn btn-primary"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </button>

      {/* PAGE STATUS */}
      <span className="fw-bold">
        Page {page} of {totalPages}
      </span>

      {/* NEXT BUTTON */}
      <button
        className="btn btn-primary"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>

    </div>
  );
}
