import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("button 엘리먼트를 렌더링한다", () => {
    render(<Button>클릭</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("children 텍스트를 렌더링한다", () => {
    render(<Button>확인</Button>);
    expect(screen.getByText("확인")).toBeInTheDocument();
  });

  it("disabled=true일 때 button에 disabled 속성이 설정된다", () => {
    render(<Button disabled>비활성화</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("disabled=true일 때 onClick이 호출되지 않는다", async () => {
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        비활성화
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"), {
      pointerEventsCheck: 0,
    });
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("onClick 핸들러가 호출된다", async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>클릭</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("type prop이 button 엘리먼트에 전달된다", () => {
    render(<Button type="submit">제출</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("className prop이 button 엘리먼트에 전달된다", () => {
    render(<Button className="custom-class">버튼</Button>);
    expect(screen.getByRole("button")).toHaveClass("custom-class");
  });

  it("aria-label prop이 button 엘리먼트에 전달된다", () => {
    render(<Button aria-label="검색 버튼">버튼</Button>);
    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-label",
      "검색 버튼",
    );
  });

  it("iconOnly=true일 때 children을 렌더링하지 않는다", () => {
    render(
      <Button iconOnly aria-label="아이콘 버튼" icon="search">
        숨겨진 텍스트
      </Button>,
    );
    expect(screen.queryByText("숨겨진 텍스트")).not.toBeInTheDocument();
  });

  it("icon prop이 있고 iconOnly=true일 때 Icon 컴포넌트를 렌더링한다", () => {
    render(<Button iconOnly icon="search" aria-label="검색" />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it("leadingIcon prop이 있을 때 label 버튼 앞에 Icon 컴포넌트를 렌더링한다", () => {
    render(<Button leadingIcon="search">버튼</Button>);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });

  it.each([
    "core",
    "core-light",
    "mono",
    "mono-light",
    "warning",
    "warning-light",
    "outline",
  ] as const)('"%s" variant가 에러 없이 렌더링된다', (variant) => {
    render(<Button variant={variant}>버튼</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it.each(["sm", "md", "lg"] as const)(
    '"%s" size가 에러 없이 렌더링된다',
    (size) => {
      render(<Button size={size}>버튼</Button>);
      expect(screen.getByRole("button")).toBeInTheDocument();
    },
  );
});
