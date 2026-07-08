import App from "@/App";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("Rabithah platform app", () => {
  it("renders the homepage hero content", () => {
    render(<App />);

    expect(
      screen.getByText("Preserving heritage through a modern digital genealogy experience.")
    ).toBeInTheDocument();
    expect(screen.getByText("Heritage & genealogy portal")).toBeInTheDocument();
  });

  it("shows the family search call to action", () => {
    render(<App />);

    expect(screen.getAllByRole("link", { name: /family search/i }).length).toBeGreaterThan(0);
  });

  it("renders the about page route", () => {
    window.history.pushState({}, "", "/about");
    render(<App />);
    expect(screen.getByText("About the Digital Heritage Platform")).toBeInTheDocument();
  });
});
