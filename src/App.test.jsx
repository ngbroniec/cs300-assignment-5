import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, expect, test, vi } from "vitest";
import App from "./App.jsx";

const books = [
  { id: "books-01", title: "Robot Garden", creator: "Mina Reed", category: "Science fiction", minutes: 240, description: "d" },
  { id: "books-02", title: "River Sketches", creator: "Leo Park", category: "Art", minutes: 180, description: "d" }
];
const stubFetch = (impl) => vi.stubGlobal("fetch", vi.fn(impl));
const ok = (data) => async () => ({ ok: true, json: async () => data });
const renderAt = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
afterEach(() => vi.unstubAllGlobals());

test("shows the not-found page for an unknown path", async () => {
  stubFetch(ok([]));
  renderAt("/no-such-page");
  expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
});

test("detail route shows the book named by the id, and not-found for a bad id", async () => {
  stubFetch(ok(books));
  const { unmount } = renderAt("/books/books-02");
  expect(await screen.findByRole("heading", { name: "River Sketches" })).toBeInTheDocument();
  unmount();
  renderAt("/books/books-99");
  expect(await screen.findByRole("heading", { name: "Book not found" })).toBeInTheDocument();
});