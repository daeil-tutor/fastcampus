import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Chip } from "./Chip";

describe("Chip", () => {
  it("레이블 텍스트를 렌더링한다", () => {
    render(<Chip type="category" label="카테고리" />);
    expect(screen.getByText("카테고리")).toBeInTheDocument();
  });

  it("type=category일 때 에러 없이 렌더링된다", () => {
    render(<Chip type="category" label="카테고리" />);
    expect(screen.getByText("카테고리")).toBeInTheDocument();
  });

  it("type=notice일 때 에러 없이 렌더링된다", () => {
    render(<Chip type="notice" label="공지" />);
    expect(screen.getByText("공지")).toBeInTheDocument();
  });

  it("className prop이 전달된다", () => {
    render(<Chip type="category" label="테스트" className="custom-chip" />);
    expect(screen.getByText("테스트").closest("span")).toHaveClass(
      "custom-chip",
    );
  });
});
