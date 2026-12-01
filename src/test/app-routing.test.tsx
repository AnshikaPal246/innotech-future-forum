import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Index } from "@/routes/index";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("shows the requested 15 December 2025 event and full one-day agenda", () => {
    render(<Index />);

    expect(screen.getByText("15 December 2025")).toBeInTheDocument();
    expect(document.querySelectorAll("#schedule time")).toHaveLength(10);
    expect(screen.getAllByAltText(/^Portrait of /)).toHaveLength(6);
  });
});
