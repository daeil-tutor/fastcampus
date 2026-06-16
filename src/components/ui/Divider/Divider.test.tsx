import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Divider } from "./Divider";

describe("Divider", () => {
  it("기본 수평 구분선을 렌더링한다", () => {
    render(<Divider />);
    const separator = screen.getByRole("separator");
    expect(separator).toBeInTheDocument();
    expect(separator).toHaveAttribute("aria-orientation", "horizontal");
  });

  it('orientation="vertical" 일 때 수직 구분선을 렌더링한다', () => {
    render(<Divider orientation="vertical" />);
    const separator = screen.getByRole("separator");
    expect(separator).toBeInTheDocument();
    expect(separator).toHaveAttribute("aria-orientation", "vertical");
  });

  it("label이 있을 때 텍스트를 표시한다", () => {
    render(<Divider label="OR" />);
    expect(screen.getByText("OR")).toBeInTheDocument();
  });

  it("label이 있을 때도 separator role을 유지한다", () => {
    render(<Divider label="OR" />);
    const separator = screen.getByRole("separator");
    expect(separator).toBeInTheDocument();
    expect(separator).toHaveAttribute("aria-orientation", "horizontal");
  });

  it("className prop을 외부 요소에 전달한다", () => {
    render(<Divider className="custom-class" />);
    const separator = screen.getByRole("separator");
    expect(separator).toHaveClass("custom-class");
  });
});
