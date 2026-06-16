import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Toolbar } from "./Toolbar";

const sortItems = [
  { label: "최신글" },
  { label: "인기글" },
  { label: "추천글" },
];

describe("Toolbar", () => {
  it("정렬 탭과 검색 바가 모두 렌더링된다", () => {
    render(<Toolbar sortItems={sortItems} activeSortIndex={0} />);
    expect(screen.getByText("최신글")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("activeSortIndex에 해당하는 탭이 선택 상태다", () => {
    render(<Toolbar sortItems={sortItems} activeSortIndex={0} />);
    const button = screen.getByText("최신글").closest("button");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("정렬 탭 클릭 시 onSortItemClick이 호출된다", async () => {
    const handleSortClick = vi.fn();
    render(
      <Toolbar
        sortItems={sortItems}
        activeSortIndex={0}
        onSortItemClick={handleSortClick}
      />,
    );
    await userEvent.click(screen.getByText("인기글"));
    expect(handleSortClick).toHaveBeenCalledWith(1);
  });

  it("검색 입력 시 onSearchChange가 호출된다", async () => {
    const handleSearchChange = vi.fn();
    render(
      <Toolbar
        sortItems={sortItems}
        activeSortIndex={0}
        onSearchChange={handleSearchChange}
      />,
    );
    await userEvent.type(screen.getByRole("textbox"), "검색");
    expect(handleSearchChange).toHaveBeenCalled();
  });
});
