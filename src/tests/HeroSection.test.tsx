import { render, screen } from "@testing-library/react";
jest.mock("../styles/components/HeroSection.module.css", () => ({}));
import HeroSection from "../components/HeroSection";
import { getDictionary } from "../i18n";

describe("HeroSection", () => {
  it("renders in English", () => {
    render(<HeroSection dict={getDictionary("en").hero} />);
    expect(screen.getByText(/Alan Szuster/i)).toBeInTheDocument();
    expect(screen.getByText("Download CV")).toBeInTheDocument();
  });

  it("renders in Polish", () => {
    render(<HeroSection dict={getDictionary("pl").hero} />);
    expect(screen.getByText("Pobierz CV")).toBeInTheDocument();
    expect(screen.getByAltText("Portret Alana Szustera")).toBeInTheDocument();
  });
});
