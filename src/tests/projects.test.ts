import { getLocalizedProject, getProject, projects } from "../content/projects";
import sitemap from "../app/sitemap";
import { getDictionary, locales } from "../i18n";

describe("projects content", () => {
  it("has unique, URL-safe slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9-]+$/));
  });

  it("finds a project by slug and returns undefined for unknown ones", () => {
    expect(getProject("doodleai")?.repo).toBe("alanszuster/doodleai");
    expect(getProject("nope")).toBeUndefined();
    expect(getLocalizedProject("en", "nope")).toBeUndefined();
  });

  describe.each(locales)("in %s", (lang) => {
    it("has the texts every project page renders", () => {
      projects.forEach((p) => {
        const project = getLocalizedProject(lang, p.slug);
        expect(project).toBeDefined();
        expect(project!.title.length).toBeGreaterThan(0);
        expect(project!.description.length).toBeGreaterThan(0);
        expect(project!.highlights.length).toBeGreaterThan(0);
        p.links.forEach((link) =>
          expect(project!.linkLabels[link.kind]).toBeTruthy(),
        );
      });
    });

    it("keeps summaries short enough for a meta description", () => {
      projects.forEach((p) =>
        expect(
          getLocalizedProject(lang, p.slug)!.summary.length,
        ).toBeLessThanOrEqual(160),
      );
    });

    it("gives every work project tags", () => {
      getDictionary(lang).projects.work.forEach((p) =>
        expect(p.tags.length).toBeGreaterThan(0),
      );
    });
  });

  it("lists every project page in both languages in the sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    projects.forEach((p) => {
      expect(urls.some((u) => u.endsWith(`/projects/${p.slug}`))).toBe(true);
      expect(urls.some((u) => u.endsWith(`/pl/projects/${p.slug}`))).toBe(true);
    });
  });
});
