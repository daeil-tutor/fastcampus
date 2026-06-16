import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PostWriteHeader } from "./PostWriteHeader";

describe("PostWriteHeader", () => {
  it("기본 제목을 렌더링한다", () => {
    render(<PostWriteHeader />);
    expect(
      screen.getByRole("heading", { name: "게시글 쓰기" }),
    ).toBeInTheDocument();
  });

  it("기본 부제를 렌더링한다", () => {
    render(<PostWriteHeader />);
    expect(
      screen.getByText("건전한 커뮤니티를 위해 바른말 고운말을 씁시다."),
    ).toBeInTheDocument();
  });

  it("title prop이 적용된다", () => {
    render(<PostWriteHeader title="공지사항" />);
    expect(
      screen.getByRole("heading", { name: "공지사항" }),
    ).toBeInTheDocument();
  });

  it("subtitle prop이 적용된다", () => {
    render(<PostWriteHeader subtitle="설명" />);
    expect(screen.getByText("설명")).toBeInTheDocument();
  });

  it("className prop이 적용된다", () => {
    const { container } = render(<PostWriteHeader className="custom" />);
    expect(container.firstChild).toHaveClass("custom");
  });
});
