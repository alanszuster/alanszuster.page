import { getProject, projects, workProjects } from "../content/projects";
import sitemap from "../app/sitemap";

describe("projects content", () => {
  it("has unique, URL-safe slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9-]+$/));
  });

  it("keeps summaries short enough for a meta description", () => {
    projects.forEach((p) =>
      expect(p.summary.length).toBeLessThanOrEqual(160),
    );
  });

  it("gives every project the content its page renders", () => {
    projects.forEach((p) => {
      expect(p.description.length).toBeGreaterThan(0);
      expect(p.highlights.length).toBeGreaterThan(0);
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.links.length).toBeGreaterThan(0);
    });
    workProjects.forEach((p) => expect(p.tags.length).toBeGreaterThan(0));
  });

  it("finds a project by slug and returns undefined for unknown ones", () => {
    expect(getProject("doodleai")?.title).toMatch(/DoodleAI/);
    expect(getProject("nope")).toBeUndefined();
  });

  it("lists every project page in the sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    projects.forEach((p) =>
      expect(urls.some((u) => u.endsWith(`/projects/${p.slug}`))).toBe(true),
    );
  });
});
