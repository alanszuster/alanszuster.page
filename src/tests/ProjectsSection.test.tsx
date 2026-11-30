import { render, screen } from "@testing-library/react";
jest.mock("../styles/components/ProjectsSection.module.css", () => ({}));
import ProjectsSection from "../components/ProjectsSection";
import { projects } from "../content/projects";
import { getDictionary, type Locale } from "../i18n";

describe.each<Locale>(["en", "pl"])("ProjectsSection (%s)", (lang) => {
  const dict = getDictionary(lang);
  const prefix = lang === "en" ? "" : `/${lang}`;

  it("renders the section with every project", () => {
    render(<ProjectsSection lang={lang} dict={dict.projects} />);
    expect(
      screen.getByRole("heading", { level: 2, name: dict.projects.title }),
    ).toBeInTheDocument();
    const titles = [
      ...dict.projects.work.map((p) => p.title),
      ...projects.map((p) => dict.projects.items[p.slug].title),
    ];
    titles.forEach((title) => {
      expect(
        screen.getByRole("heading", { level: 3, name: title }),
      ).toBeInTheDocument();
    });
  });

  it("links each project to its own page in the same language", () => {
    render(<ProjectsSection lang={lang} dict={dict.projects} />);
    projects.forEach((p) => {
      const links = screen
        .getAllByRole("link")
        .filter((a) => a.getAttribute("href") === `${prefix}/projects/${p.slug}`);
      expect(links.length).toBeGreaterThan(0);
    });
  });
});
