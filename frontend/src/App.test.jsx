import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";

// No network in tests: every request the pages make resolves empty.
vi.mock("axios", () => {
  const empty = () => Promise.resolve({ data: [] });
  const client = { get: empty, post: empty, put: empty, delete: empty, create: () => client, defaults: { headers: {} },
    interceptors: { request: { use: () => {} }, response: { use: () => {} } } };
  return { default: client };
});
globalThis.fetch = vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve({}) }));

afterEach(() => {
  cleanup();
  localStorage.clear();
});

function at(path) {
  window.history.pushState({}, "", path);
  return render(<App />);
}

describe("routing", () => {
  it("renders the home page", () => {
    at("/");
    expect(screen.getByRole("heading", { level: 1, name: "STOCK MARKET PREDICTION" })).toBeInTheDocument();
    expect(screen.getByText("Forecast Horizon")).toBeInTheDocument();
  });

  it("renders the sign-in form", () => {
    at("/login");
    expect(screen.getAllByRole("button").length).toBeGreaterThan(0);
  });

  it("sends a signed-out visitor from the dashboard to sign in", () => {
    at("/dashboard");
    expect(window.location.pathname).toBe("/login");
  });
});
