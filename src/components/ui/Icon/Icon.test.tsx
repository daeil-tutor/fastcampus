import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "./Icon";
import type { IconName } from "./Icon";

describe("Icon", () => {
  it("기본 렌더링: SVG 엘리먼트가 출력된다", () => {
    const { container } = render(<Icon name="search" />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("size prop이 SVG width/height에 반영된다", () => {
    const { container } = render(<Icon name="search" size={24} />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("height", "24");
  });

  it("기본 size는 16이다", () => {
    const { container } = render(<Icon name="close" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "16");
    expect(svg).toHaveAttribute("height", "16");
  });

  it("color prop이 style에 반영된다", () => {
    const { container } = render(
      <Icon name="heart_fill" color="var(--color-interactive-primary)" />,
    );
    const svg = container.querySelector("svg");
    expect(svg).toHaveStyle({ color: "var(--color-interactive-primary)" });
  });

  it("google 아이콘은 color style이 적용되지 않는다 (멀티컬러)", () => {
    const { container } = render(
      <Icon name="google" color="var(--color-interactive-primary)" />,
    );
    const svg = container.querySelector("svg");
    // google은 isMultiColor=true 이므로 style.color가 없다
    expect(svg?.style.color).toBe("");
  });

  it("aria-label prop이 있으면 role=img와 함께 렌더링된다", () => {
    render(<Icon name="search" aria-label="검색" />);
    const svg = screen.getByRole("img", { name: "검색" });
    expect(svg).toBeInTheDocument();
  });

  it("aria-label이 없으면 aria-hidden=true로 렌더링된다", () => {
    const { container } = render(<Icon name="search" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("className prop이 SVG에 전달된다", () => {
    const { container } = render(<Icon name="menu" className="test-class" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("test-class");
  });

  const allIcons: IconName[] = [
    "iconview",
    "arrow_left",
    "arrow_right",
    "user",
    "ai",
    "dog",
    "eye-on",
    "eye-off",
    "design",
    "menu",
    "notification",
    "close",
    "search",
    "message",
    "heart_empty",
    "heart_fill",
    "check",
    "pencil",
    "google",
  ];

  it.each(allIcons)('"%s" 아이콘이 에러 없이 렌더링된다', (name) => {
    const { container } = render(<Icon name={name} />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });
});
