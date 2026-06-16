import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SortTab } from "./SortTab";

const items = [{ label: "최신글" }, { label: "인기글" }, { label: "추천글" }];

describe("SortTab", () => {
  it("모든 탭 아이템이 렌더링된다", () => {
    render(<SortTab items={items} activeIndex={0} />);
    expect(screen.getByText("최신글")).toBeInTheDocument();
    expect(screen.getByText("인기글")).toBeInTheDocument();
    expect(screen.getByText("추천글")).toBeInTheDocument();
  });

  it("activeIndex에 해당하는 탭이 select 상태다", () => {
    render(<SortTab items={items} activeIndex={1} />);
    const activeButton = screen.getByText("인기글").closest("button");
    expect(activeButton).toHaveAttribute("aria-pressed", "true");
  });

  it("비활성 탭은 default 상태다", () => {
    render(<SortTab items={items} activeIndex={0} />);
    const inactiveButton = screen.getByText("인기글").closest("button");
    expect(inactiveButton).toHaveAttribute("aria-pressed", "false");
  });

  it("탭 클릭 시 onItemClick이 인덱스와 함께 호출된다", async () => {
    const handleClick = vi.fn();
    render(<SortTab items={items} activeIndex={0} onItemClick={handleClick} />);
    await userEvent.click(screen.getByText("인기글"));
    expect(handleClick).toHaveBeenCalledWith(1);
  });

  it("구분선이 탭 사이에 렌더링된다", () => {
    render(<SortTab items={items} activeIndex={0} />);
    const separators = screen.getAllByRole("separator");
    expect(separators).toHaveLength(items.length - 1);
  });
});
