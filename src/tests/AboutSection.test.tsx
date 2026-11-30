import { render, screen } from "@testing-library/react";
jest.mock("../styles/components/AboutSection.module.css", () => ({}));
import AboutSection from "../components/AboutSection";
import { getDictionary, locales } from "../i18n";

describe.each(locales)("AboutSection (%s)", (lang) => {
  it("renders the heading and every paragraph", () => {
    const dict = getDictionary(lang).about;
    render(<AboutSection dict={dict} />);
    expect(
      screen.getByRole("heading", { level: 2, name: dict.title }),
    ).toBeInTheDocument();
    dict.paragraphs.forEach((text) =>
      expect(screen.getByText(text)).toBeInTheDocument(),
    );
  });
});

it("keeps the English text as written and has the Polish one in Polish", () => {
  expect(getDictionary("en").about.paragraphs[0]).toMatch(
    /^I'm a Cloud & AI Engineer working across cloud infrastructure/,
  );
  expect(getDictionary("pl").about.title).toBe("O mnie");
  expect(getDictionary("pl").about.paragraphs[0]).toMatch(/^Pracuję jako/);
});
