import { render, screen } from "@testing-library/react";
jest.mock("../styles/components/SkillsSection.module.css", () => ({}));
import SkillsSection from "../components/SkillsSection";
import { getDictionary } from "../i18n";

describe("SkillsSection", () => {
  it("renders skill groups", () => {
    render(<SkillsSection dict={getDictionary("en").skills} />);
    expect(screen.getByText("Skills")).toBeInTheDocument();
    expect(screen.getByText("Terraform")).toBeInTheDocument();
  });

  it("translates the heading but keeps technology names", () => {
    render(<SkillsSection dict={getDictionary("pl").skills} />);
    expect(screen.getByText("Umiejętności")).toBeInTheDocument();
    expect(screen.getByText("Terraform")).toBeInTheDocument();
  });
});
