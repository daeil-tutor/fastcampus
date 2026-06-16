import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SortTabItem } from "./SortTabItem";

describe("SortTabItem", () => {
  it("텍스트를 렌더링한다", () => {
    render(<SortTabItem state="default" text="인기글" />);
    expect(screen.getByText("인기글")).toBeInTheDocument();
  });

  it("state=default일 때 aria-pressed가 false다", () => {
    render(<SortTabItem state="default" text="인기글" />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
  });

  it("state=select일 때 aria-pressed가 true다", () => {
    render(<SortTabItem state="select" text="최신글" />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("state=select일 때 check 아이콘이 렌더링된다", () => {
    render(<SortTabItem state="select" text="최신글" />);
    expect(screen.getByLabelText("check")).toBeInTheDocument();
  });

  it("state=default일 때 check 아이콘이 없다", () => {
    render(<SortTabItem state="default" text="인기글" />);
    expect(screen.queryByLabelText("check")).not.toBeInTheDocument();
  });

  it("클릭 시 onClick이 호출된다", async () => {
    const handleClick = vi.fn();
    render(<SortTabItem state="default" text="인기글" onClick={handleClick} />);
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledOnce();
  });
});
