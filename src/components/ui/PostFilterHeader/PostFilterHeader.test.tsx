import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PostFilterHeader } from "./PostFilterHeader";

const SORT_ITEMS = [{ label: "최신글" }, { label: "인기글" }];

describe("PostFilterHeader", () => {
  it("기본 제목을 렌더링한다", () => {
    render(<PostFilterHeader sortItems={SORT_ITEMS} activeSortIndex={0} />);
    expect(
      screen.getByRole("heading", { name: "전체 게시글" }),
    ).toBeInTheDocument();
  });

  it("title prop이 적용된다", () => {
    render(
      <PostFilterHeader
        title="공지"
        sortItems={SORT_ITEMS}
        activeSortIndex={0}
      />,
    );
    expect(screen.getByRole("heading", { name: "공지" })).toBeInTheDocument();
  });

  it("글쓰기 버튼이 렌더링된다", () => {
    render(<PostFilterHeader sortItems={SORT_ITEMS} activeSortIndex={0} />);
    expect(screen.getByRole("button", { name: "글쓰기" })).toBeInTheDocument();
  });

  it("onWriteClick 콜백이 호출된다", async () => {
    const handleWrite = vi.fn();
    render(
      <PostFilterHeader
        sortItems={SORT_ITEMS}
        activeSortIndex={0}
        onWriteClick={handleWrite}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "글쓰기" }));
    expect(handleWrite).toHaveBeenCalledTimes(1);
  });

  it("정렬 탭 항목들이 렌더링된다", () => {
    render(<PostFilterHeader sortItems={SORT_ITEMS} activeSortIndex={0} />);
    expect(screen.getByText("최신글")).toBeInTheDocument();
    expect(screen.getByText("인기글")).toBeInTheDocument();
  });

  it("onSortChange가 탭 클릭 시 호출된다", async () => {
    const handleSort = vi.fn();
    render(
      <PostFilterHeader
        sortItems={SORT_ITEMS}
        activeSortIndex={0}
        onSortChange={handleSort}
      />,
    );
    await userEvent.click(screen.getByText("인기글"));
    expect(handleSort).toHaveBeenCalledWith(1);
  });

  it("검색바가 렌더링된다", () => {
    render(<PostFilterHeader sortItems={SORT_ITEMS} activeSortIndex={0} />);
    expect(
      screen.getByPlaceholderText("제목, 내용, 작성자"),
    ).toBeInTheDocument();
  });

  it("onSearchChange가 호출된다", async () => {
    const handleSearch = vi.fn();
    render(
      <PostFilterHeader
        sortItems={SORT_ITEMS}
        activeSortIndex={0}
        onSearchChange={handleSearch}
      />,
    );
    await userEvent.type(
      screen.getByPlaceholderText("제목, 내용, 작성자"),
      "a",
    );
    expect(handleSearch).toHaveBeenCalledWith("a");
  });
});
