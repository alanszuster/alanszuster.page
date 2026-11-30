import { render, screen } from "@testing-library/react";
jest.mock("../styles/components/ProjectsSection.module.css", () => ({}));
import ProjectsSection from "../components/ProjectsSection";
import { projects, workProjects } from "../content/projects";

describe("ProjectsSection", () => {
  it("renders the section with every project", () => {
    render(<ProjectsSection />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Projects" }),
    ).toBeInTheDocument();
    [...workProjects, ...projects].forEach((p) => {
      expect(
        screen.getByRole("heading", { level: 3, name: p.title }),
      ).toBeInTheDocument();
    });
  });

  it("links each personal project to its own page", () => {
    render(<ProjectsSection />);
    projects.forEach((p) => {
      const links = screen
        .getAllByRole("link")
        .filter((a) => a.getAttribute("href") === `/projects/${p.slug}`);
      expect(links.length).toBeGreaterThan(0);
    });
  });
});
