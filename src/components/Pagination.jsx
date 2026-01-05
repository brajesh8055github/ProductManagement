export default function Pagination({ total, page, limit, setPage }) {
  const pages = Math.ceil(total / limit);
  return (
    <div>
      {[...Array(pages)].map((_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          className={page === i + 1 ? "active" : ""}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
