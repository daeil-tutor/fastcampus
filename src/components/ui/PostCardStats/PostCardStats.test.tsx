import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PostCardStats } from "./PostCardStats";

describe("PostCardStats", () => {
  it("조회수와 좋아요 수를 렌더링한다", () => {
    render(<PostCardStats viewcount="128" likecount="32" />);
    expect(screen.getByText("128")).toBeInTheDocument();
    expect(screen.getByText("32")).toBeInTheDocument();
  });

  it("기본값(0)으로 렌더링된다", () => {
    render(<PostCardStats />);
    expect(screen.getAllByText("0")).toHaveLength(2);
  });

  it("className prop이 전달된다", () => {
    const { container } = render(
      <PostCardStats viewcount="1" likecount="2" className="custom-stats" />,
    );
    expect(container.firstChild).toHaveClass("custom-stats");
  });
});
