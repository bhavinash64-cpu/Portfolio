import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StrangerThingsExperience } from "@/components/stranger-things/StrangerThingsExperience";
import { routeTree } from "@/routeTree.gen";

describe("Stranger Things Figma-to-Code experience", () => {
  it("registers the /stranger-things route in the generated routeTree", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/stranger-things");
    expect(matches.at(-1)?.routeId).toBe("/stranger-things");
  });

  it("renders Home hero, about section, and Upside Down monsters CTA", () => {
    render(<StrangerThingsExperience embedded />);
    expect(screen.getByText(/^DARKNESS$/i)).toBeInTheDocument();
    expect(screen.getByText(/NEVER LEFT/i)).toBeInTheDocument();
    expect(screen.getByText("CREATURES OF DARKNESS")).toBeInTheDocument();
    expect(screen.getByText(/Duffer Brothers/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Watch Trailer/i })).toHaveAttribute(
      "href",
      "https://www.youtube.com/watch?v=kajCUhg36R0",
    );
    expect(screen.getByRole("button", { name: /EXPLORE MONSTERS/i })).toBeInTheDocument();
  });

  it("switches through Seasons 1-5, Characters 1-12, and Monsters 1-4", async () => {
    render(<StrangerThingsExperience embedded />);

    fireEvent.click(screen.getByRole("button", { name: "SEASONS" }));
    expect(await screen.findByText(/ALL SEASONS RATING/i)).toBeInTheDocument();
    expect(screen.getByText(/Set in 1983 Indiana/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /season 4\s+episodes 9/i }));
    expect(await screen.findByText(/Season 4 \(1986\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "CHARACTERS" }));
    expect(await screen.findByText(/Mike is the heart of the friend group/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("option", { name: "Eleven" }));
    expect(
      await screen.findByText(/Eleven is a powerful girl with telekinetic abilities\./i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "MONSTERS" }));
    expect(await screen.findByText("The Mind Flayer")).toBeInTheDocument();
    expect(screen.getByText("The Demobat")).toBeInTheDocument();
    expect(screen.getByText("The Demodog")).toBeInTheDocument();
    expect(screen.getByText("VECNA")).toBeInTheDocument();
  });
});
