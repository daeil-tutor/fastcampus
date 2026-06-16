import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Logo } from "./Logo";

describe("Logo", () => {
  it("기본 렌더링 — role=img 로 접근 가능해야 한다", () => {
    render(<Logo />);
    const logo = screen.getByRole("img", { name: "FigmaPedia" });
    expect(logo).toBeInTheDocument();
  });

  it("기본 크기 — width=186, height=38", () => {
    render(<Logo />);
    const logo = screen.getByRole("img");
    expect(logo).toHaveAttribute("width", "186");
    expect(logo).toHaveAttribute("height", "38");
  });

  it("width/height prop 커스텀 값이 반영된다", () => {
    render(<Logo width={93} height={19} />);
    const logo = screen.getByRole("img");
    expect(logo).toHaveAttribute("width", "93");
    expect(logo).toHaveAttribute("height", "19");
  });

  it("className prop이 svg 엘리먼트에 전달된다", () => {
    render(<Logo className="my-logo" />);
    const logo = screen.getByRole("img");
    expect(logo).toHaveClass("my-logo");
  });

  it("aria-label prop 커스텀 값이 반영된다", () => {
    render(<Logo aria-label="커스텀 로고" />);
    const logo = screen.getByRole("img", { name: "커스텀 로고" });
    expect(logo).toBeInTheDocument();
  });

  it("viewBox가 '0 0 186 38'로 고정된다", () => {
    render(<Logo />);
    const logo = screen.getByRole("img");
    expect(logo).toHaveAttribute("viewBox", "0 0 186 38");
  });
});
