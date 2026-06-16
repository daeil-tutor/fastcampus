import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  it("기본 placeholder로 렌더링된다", () => {
    render(<SearchBar />);
    expect(
      screen.getByPlaceholderText("제목, 내용, 작성자"),
    ).toBeInTheDocument();
  });

  it("커스텀 placeholder가 적용된다", () => {
    render(<SearchBar placeholder="검색어를 입력하세요" />);
    expect(
      screen.getByPlaceholderText("검색어를 입력하세요"),
    ).toBeInTheDocument();
  });

  it("search 아이콘이 렌더링된다", () => {
    render(<SearchBar />);
    expect(screen.getByLabelText("search")).toBeInTheDocument();
  });

  it("value prop이 적용된다", () => {
    render(<SearchBar value="React" onChange={vi.fn()} />);
    expect(screen.getByRole("textbox")).toHaveValue("React");
  });

  it("타이핑 시 onChange가 호출된다", async () => {
    const handleChange = vi.fn();
    render(<SearchBar onChange={handleChange} />);
    await userEvent.type(screen.getByRole("textbox"), "검색");
    expect(handleChange).toHaveBeenCalled();
  });
});
