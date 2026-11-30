import { render, screen } from "@testing-library/react";
jest.mock("../styles/components/ExperienceSection.module.css", () => ({}));
import ExperienceSection from "../components/ExperienceSection";
import { getDictionary } from "../i18n";

describe("ExperienceSection", () => {
  it("renders roles", () => {
    render(<ExperienceSection dict={getDictionary("en").experience} />);
    expect(screen.getByText("Site Reliability Engineer")).toBeInTheDocument();
    expect(screen.getByText("ServiceNow Developer")).toBeInTheDocument();
    expect(screen.getByText("IT Operator")).toBeInTheDocument();
  });

  it("renders the Polish heading and dates", () => {
    render(<ExperienceSection dict={getDictionary("pl").experience} />);
    expect(screen.getByText("Doświadczenie")).toBeInTheDocument();
    expect(screen.getByText("maj 2024 — obecnie")).toBeInTheDocument();
  });
});
