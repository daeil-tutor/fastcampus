import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./Input";

describe("Input", () => {
  it("input 엘리먼트를 렌더링한다", () => {
    render(<Input />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("기본 placeholder가 적용된다", () => {
    render(<Input />);
    expect(
      screen.getByPlaceholderText("제목을 입력해주세요."),
    ).toBeInTheDocument();
  });

  it("placeholder prop이 적용된다", () => {
    render(<Input placeholder="이메일" />);
    expect(screen.getByPlaceholderText("이메일")).toBeInTheDocument();
  });

  it("value prop이 적용된다", () => {
    render(<Input value="hello" onChange={() => {}} />);
    expect(screen.getByRole("textbox")).toHaveValue("hello");
  });

  it("onChange가 호출된다", async () => {
    const handleChange = vi.fn();
    render(<Input onChange={handleChange} />);
    await userEvent.type(screen.getByRole("textbox"), "a");
    expect(handleChange).toHaveBeenCalledWith("a");
  });

  it("disabled=true일 때 입력이 비활성화된다", () => {
    render(<Input disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("type prop이 input 엘리먼트에 전달된다", () => {
    render(<Input type="email" placeholder="이메일" />);
    expect(screen.getByPlaceholderText("이메일")).toHaveAttribute(
      "type",
      "email",
    );
  });

  it("name prop이 input 엘리먼트에 전달된다", () => {
    render(<Input name="title" />);
    expect(screen.getByRole("textbox")).toHaveAttribute("name", "title");
  });

  it("aria-label이 명시되지 않으면 placeholder가 사용된다", () => {
    render(<Input placeholder="ph 텍스트" />);
    expect(screen.getByRole("textbox")).toHaveAttribute(
      "aria-label",
      "ph 텍스트",
    );
  });

  it("className prop이 컨테이너에 적용된다", () => {
    const { container } = render(<Input className="custom" />);
    expect(container.firstChild).toHaveClass("custom");
  });
});
