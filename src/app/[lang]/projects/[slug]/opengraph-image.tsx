import { ImageResponse } from "next/og";
import { getLocalizedProject, projects } from "../../../../content/projects";

export const alt = "Project by Alan Szuster";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// The image text is always English: it is branding, and it avoids relying on
// the default font having every Polish letter.

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getLocalizedProject("en", slug);
  const title = project?.title ?? "Project";
  const stack = (project?.stack ?? []).slice(0, 5).join(" · ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0f141b 0%, #16263a 100%)",
          color: "#f1f6fb",
        }}
      >
        <div style={{ fontSize: 28, color: "#ffc56b", letterSpacing: 2 }}>
          PROJECT
        </div>
        <div
          style={{
            fontSize: title.length > 32 ? 72 : 88,
            fontWeight: 700,
            marginTop: 24,
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 32, color: "#a7b4c8", marginTop: 36 }}>
          {stack}
        </div>
        <div style={{ fontSize: 40, color: "#5fc8ff", marginTop: 56 }}>
          Alan Szuster · Site Reliability Engineer
        </div>
      </div>
    ),
    size,
  );
}
