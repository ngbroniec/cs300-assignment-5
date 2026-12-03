import { Link, NavLink, Navigate, Route, Routes, useParams, useSearchParams } from "react-router";
import "./styles.css";
import { useBooks } from "./useBooks.js";
import { BookList, PageHeading, RequestState } from "./components.jsx";

function BooksPage() {
  const { status, books, error, retry } = useBooks();
  return (
    <>
      <PageHeading>All books</PageHeading>
      <RequestState status={status} error={error} retry={retry} emptyText="No books are available." />
      {status === "success" && <BookList books={books} />}
    </>
  );
}

function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const { status, books, error, retry } = useBooks();
  const results = books.filter((b) =>
    `${b.title} ${b.creator}`.toLowerCase().includes(q.toLowerCase())
  );
  return (
    <>
      <PageHeading>Search for books</PageHeading>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="q">Search for book titles and creators</label>
        <input id="q" type="search" value={params.get("q") ?? ""}
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} />
      </form>
      <RequestState status={status} error={error} retry={retry} emptyText="No books are available." />
      {status === "success" && (results.length
        ? <BookList books={results} />
        : <p role="status">No books found to match “{q}”.</p>)}
    </>
  );
}

function NotFound({ what = "Page" }) {
  return (
    <>
      <PageHeading title="Not found">{`${what} not found`}</PageHeading>
      <p>Whoops, we couldn't find that. <Link to="/books">Back to all books</Link></p>
    </>
  );
}

function BookDetailPage() {
  const { id } = useParams();
  const { status, books, error, retry } = useBooks(id);
  const book = books.find((b) => b.id === id);

  if (status === "success" && !book) return <NotFound what="Book" />;
  return (
    <>
      <PageHeading title={book?.title ?? "Book"}>{book ? book.title : "Book details"}</PageHeading>
      <RequestState status={status} error={error} retry={retry} emptyText="No books are available." />
      {book && (
        <article>
          <p>By {book.creator}</p>
          <p>Category: {book.category}</p>
          <p>Reading time: {book.minutes} minutes</p>
          <p>{book.description}</p>
          <Link to="/books">All books</Link>
        </article>
      )}
    </>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to the content</a>
      <header>
        <nav aria-label="Main">
          <NavLink to="/books">Browse</NavLink>
          <NavLink to="/search?q=robot">Search</NavLink>
        </nav>
      </header>
      <main id="main">
        <Routes>
          <Route path="/" element={<Navigate to="/books" replace />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/books/:id" element={<BookDetailPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}