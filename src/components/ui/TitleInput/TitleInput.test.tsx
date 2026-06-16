import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TitleInput } from "./TitleInput";

describe("TitleInput", () => {
  it("label과 placeholder를 렌더링한다", () => {
    render(<TitleInput label="이메일" placeholder="이메일을 입력하세요" />);
    expect(screen.getByText("이메일")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("이메일을 입력하세요"),
    ).toBeInTheDocument();
  });

  it("타이핑할 때마다 onChange가 호출된다", async () => {
    const handleChange = vi.fn();
    render(<TitleInput label="이메일" onChange={handleChange} />);

    const input = screen.getByLabelText("이메일");
    await userEvent.type(input, "abc");

    expect(handleChange).toHaveBeenCalledTimes(3);
    expect(handleChange).toHaveBeenNthCalledWith(1, "a");
    expect(handleChange).toHaveBeenNthCalledWith(2, "b");
    expect(handleChange).toHaveBeenNthCalledWith(3, "c");
  });

  it("error prop이 있으면 aria-invalid='true'와 에러 메시지를 표시한다", () => {
    render(
      <TitleInput label="이메일" error="이메일 형식이 올바르지 않습니다" />,
    );
    const input = screen.getByLabelText("이메일");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(
      screen.getByText("이메일 형식이 올바르지 않습니다"),
    ).toBeInTheDocument();
  });

  it("error가 없으면 aria-invalid가 설정되지 않는다", () => {
    render(<TitleInput label="이메일" />);
    const input = screen.getByLabelText("이메일");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("disabled=true이면 input이 비활성화된다", () => {
    render(<TitleInput label="이메일" disabled />);
    const input = screen.getByLabelText("이메일");
    expect(input).toBeDisabled();
  });

  it("disabled일 때 타이핑해도 onChange가 호출되지 않는다", async () => {
    const handleChange = vi.fn();
    render(<TitleInput label="이메일" disabled onChange={handleChange} />);
    const input = screen.getByLabelText("이메일");
    await userEvent.type(input, "x");
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("id 미지정 시 label htmlFor와 input id가 자동 연결된다", () => {
    render(<TitleInput label="이메일" />);
    const label = screen.getByText("이메일");
    const input = screen.getByLabelText("이메일");
    expect(label.getAttribute("for")).toBeTruthy();
    expect(label.getAttribute("for")).toBe(input.getAttribute("id"));
  });

  it("id가 명시적으로 지정되면 label htmlFor와 input id가 그 값을 사용한다", () => {
    render(<TitleInput label="이메일" id="email-field" />);
    const label = screen.getByText("이메일");
    const input = screen.getByLabelText("이메일");
    expect(label.getAttribute("for")).toBe("email-field");
    expect(input.getAttribute("id")).toBe("email-field");
  });

  it("helperText가 input에 aria-describedby로 연결된다", () => {
    render(<TitleInput label="이메일" helperText="이메일 주소를 입력하세요" />);
    const input = screen.getByLabelText("이메일");
    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    const helper = document.getElementById(describedBy as string);
    expect(helper?.textContent).toBe("이메일 주소를 입력하세요");
  });

  it("error가 있으면 helperText 대신 에러 메시지가 aria-describedby로 연결된다", () => {
    render(
      <TitleInput
        label="이메일"
        helperText="이메일 주소를 입력하세요"
        error="형식 오류"
      />,
    );
    const input = screen.getByLabelText("이메일");
    const describedBy = input.getAttribute("aria-describedby");
    const referenced = document.getElementById(describedBy as string);
    expect(referenced?.textContent).toBe("형식 오류");
  });

  it("type prop이 input의 type 속성에 반영된다", () => {
    render(<TitleInput label="비밀번호" type="password" />);
    const input = screen.getByLabelText("비밀번호");
    expect(input).toHaveAttribute("type", "password");
  });

  it("type 기본값은 'text'이다", () => {
    render(<TitleInput label="제목" />);
    const input = screen.getByLabelText("제목");
    expect(input).toHaveAttribute("type", "text");
  });

  it("name prop이 input에 전달된다", () => {
    render(<TitleInput label="이메일" name="email" />);
    const input = screen.getByLabelText("이메일");
    expect(input).toHaveAttribute("name", "email");
  });

  it("controlled value가 input에 반영된다", () => {
    render(<TitleInput label="이메일" value="hello@test.com" />);
    const input = screen.getByLabelText("이메일") as HTMLInputElement;
    expect(input.value).toBe("hello@test.com");
  });

  it("className이 wrapper에 병합된다", () => {
    const { container } = render(
      <TitleInput label="이메일" className="custom-class" />,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });
});
