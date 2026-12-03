import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";

export function PageHeading({ children, title }) {
  const ref = useRef(null);
  const location = useLocation();
  useEffect(() => {
    document.title = `${title ?? children} | Book Catalog`;
    ref.current?.focus();
  }, [location.key, title, children]);
  return <h1 ref={ref} tabIndex={-1}>{children}</h1>;
}

export function RequestState({ status, error, retry, emptyText }) {
  if (status === "loading") return <p role="status">Loading books…</p>;
  if (status === "error") {
    return (
      <div role="alert">
        <p>Something went wrong: {error}</p>
        <button type="button" onClick={retry}>Retry</button>
      </div>
    );
  }
  if (status === "empty") return <p role="status">{emptyText}</p>;
  return null;
}

export function BookList({ books }) {
  return (
    <ul className="book-list">
      {books.map((b) => (
        <li key={b.id}>
          <Link to={`/books/${b.id}`}>{b.title}</Link>
          <span> by {b.creator} · {b.category} · {b.minutes} min</span>
        </li>
      ))}
    </ul>
  );
}