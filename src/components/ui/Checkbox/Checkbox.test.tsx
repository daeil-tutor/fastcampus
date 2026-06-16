import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("label 없이도 input이 렌더된다", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("label이 있으면 label 텍스트가 렌더된다", () => {
    render(<Checkbox label="동의합니다" />);
    expect(screen.getByText("동의합니다")).toBeInTheDocument();
    expect(screen.getByLabelText("동의합니다")).toBeInTheDocument();
  });

  it("클릭 시 onChange가 true와 함께 호출된다 (uncontrolled)", async () => {
    const handleChange = vi.fn();
    render(<Checkbox onChange={handleChange} />);
    const input = screen.getByRole("checkbox");
    await userEvent.click(input);
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it("uncontrolled: defaultChecked=true이면 초기 checked가 true", () => {
    render(<Checkbox defaultChecked />);
    const input = screen.getByRole("checkbox") as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it("uncontrolled: 클릭하면 내부 state로 토글된다", async () => {
    render(<Checkbox />);
    const input = screen.getByRole("checkbox") as HTMLInputElement;
    expect(input.checked).toBe(false);
    await userEvent.click(input);
    expect(input.checked).toBe(true);
    await userEvent.click(input);
    expect(input.checked).toBe(false);
  });

  it("controlled: checked prop이 truthy면 input.checked === true", () => {
    render(<Checkbox checked onChange={() => {}} />);
    const input = screen.getByRole("checkbox") as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it("controlled: 부모가 prop을 변경하지 않으면 내부에서 토글되지 않는다", async () => {
    const handleChange = vi.fn();
    render(<Checkbox checked={false} onChange={handleChange} />);
    const input = screen.getByRole("checkbox") as HTMLInputElement;
    await userEvent.click(input);
    expect(handleChange).toHaveBeenCalledWith(true);
    // controlled이므로 prop이 그대로면 checked는 false 유지
    expect(input.checked).toBe(false);
  });

  it("disabled=true이면 input이 비활성화된다", () => {
    render(<Checkbox disabled label="동의" />);
    const input = screen.getByLabelText("동의");
    expect(input).toBeDisabled();
  });

  it("disabled일 때 클릭해도 onChange가 호출되지 않는다", async () => {
    const handleChange = vi.fn();
    render(<Checkbox disabled onChange={handleChange} />);
    const input = screen.getByRole("checkbox");
    await userEvent.click(input);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("label 클릭 시에도 토글된다 (htmlFor 연결)", async () => {
    const handleChange = vi.fn();
    render(<Checkbox label="동의합니다" onChange={handleChange} />);
    const label = screen.getByText("동의합니다");
    await userEvent.click(label);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it("id 미지정 시 label htmlFor와 input id가 자동 연결된다", () => {
    render(<Checkbox label="동의" />);
    const label = screen.getByText("동의");
    const input = screen.getByLabelText("동의");
    expect(label.getAttribute("for")).toBeTruthy();
    expect(label.getAttribute("for")).toBe(input.getAttribute("id"));
  });

  it("id를 명시적으로 지정하면 label htmlFor와 input id가 그 값을 사용한다", () => {
    render(<Checkbox label="동의" id="agree-field" />);
    const label = screen.getByText("동의");
    const input = screen.getByLabelText("동의");
    expect(label.getAttribute("for")).toBe("agree-field");
    expect(input.getAttribute("id")).toBe("agree-field");
  });

  it("name과 value가 input에 전달된다", () => {
    render(<Checkbox name="terms" value="agree" />);
    const input = screen.getByRole("checkbox");
    expect(input).toHaveAttribute("name", "terms");
    expect(input).toHaveAttribute("value", "agree");
  });

  it("className이 wrapper에 병합된다", () => {
    const { container } = render(<Checkbox className="custom-class" />);
    expect(container.firstChild).toHaveClass("custom-class");
  });
});
