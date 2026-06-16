import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Date } from "./Date";

describe("Date", () => {
  it("문자열 value를 그대로 렌더링한다", () => {
    render(<Date value="26.05.06" />);
    expect(screen.getByText("26.05.06")).toBeInTheDocument();
  });

  it("Date 객체를 YY.MM.DD 포맷으로 렌더링한다", () => {
    render(<Date value={new globalThis.Date(2026, 4, 6)} />);
    expect(screen.getByText("26.05.06")).toBeInTheDocument();
  });

  it("format='YYYY.MM.DD' prop으로 4자리 연도 출력", () => {
    render(
      <Date value={new globalThis.Date(2026, 4, 6)} format="YYYY.MM.DD" />,
    );
    expect(screen.getByText("2026.05.06")).toBeInTheDocument();
  });

  it("한 자리 월/일을 0 패딩한다", () => {
    render(<Date value={new globalThis.Date(2024, 0, 5)} />);
    expect(screen.getByText("24.01.05")).toBeInTheDocument();
  });

  it("time 엘리먼트로 렌더링한다", () => {
    const { container } = render(<Date value="26.05.06" />);
    expect(container.querySelector("time")).toBeInTheDocument();
  });

  it("className prop이 적용된다", () => {
    const { container } = render(<Date value="26.05.06" className="custom" />);
    expect(container.querySelector("time")).toHaveClass("custom");
  });
});
