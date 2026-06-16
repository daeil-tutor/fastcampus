import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PostImage } from "./PostImage";

describe("PostImage", () => {
  it("기본 렌더링 (type=1)", () => {
    render(<PostImage type={1} alt="테스트 이미지" />);
    const img = screen.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("alt", "테스트 이미지");
  });

  it("type prop이 없으면 기본값 1로 렌더링", () => {
    render(<PostImage alt="기본" />);
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it.each([1, 2, 3, 4, 5, 6] as const)("type=%i 렌더링", (type) => {
    render(<PostImage type={type} alt={`이미지 ${type}`} />);
    expect(screen.getByRole("img")).toHaveAttribute("alt", `이미지 ${type}`);
  });

  it("alt 기본값은 빈 문자열", () => {
    render(<PostImage type={1} />);
    expect(screen.getByRole("img", { hidden: true })).toHaveAttribute(
      "alt",
      "",
    );
  });

  it("className prop이 컨테이너에 적용됨", () => {
    const { container } = render(
      <PostImage type={1} className="custom-class" />,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });
});
