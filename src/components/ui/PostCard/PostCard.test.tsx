import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PostCard } from "./PostCard";

const defaultProps = {
  title: "테스트 제목",
  preview: "테스트 본문 미리보기",
  timeAgo: "1분 전",
};

describe("PostCard", () => {
  it("제목, 본문, 시간을 렌더링한다", () => {
    render(<PostCard {...defaultProps} />);
    expect(screen.getByText("테스트 제목")).toBeInTheDocument();
    expect(screen.getByText("테스트 본문 미리보기")).toBeInTheDocument();
    expect(screen.getByText("1분 전")).toBeInTheDocument();
  });

  it("showThum=true일 때 이미지를 렌더링한다", () => {
    render(<PostCard {...defaultProps} showThum />);
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("showThum=false일 때 이미지를 렌더링하지 않는다", () => {
    render(<PostCard {...defaultProps} showThum={false} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("chips를 렌더링한다", () => {
    render(
      <PostCard
        {...defaultProps}
        chips={[
          { type: "notice", label: "공지" },
          { type: "category", label: "피그마" },
        ]}
      />,
    );
    expect(screen.getByText("공지")).toBeInTheDocument();
    expect(screen.getByText("피그마")).toBeInTheDocument();
  });

  it("chips가 없으면 chip 영역을 렌더링하지 않는다", () => {
    render(<PostCard {...defaultProps} chips={[]} />);
    expect(screen.queryByText("공지")).not.toBeInTheDocument();
  });

  it("viewcount와 likecount를 렌더링한다", () => {
    render(<PostCard {...defaultProps} viewcount="99" likecount="7" />);
    expect(screen.getByText("99")).toBeInTheDocument();
    expect(screen.getByText("7")).toBeInTheDocument();
  });
});
