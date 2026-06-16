import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginSetup } from "./LoginSetup";

describe("LoginSetup", () => {
  it("renders the remember checkbox checked by default", () => {
    render(<LoginSetup />);
    const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
    expect(checkbox).toBeInTheDocument();
    expect(checkbox.checked).toBe(true);
  });

  it("renders the forgot password button with default label", () => {
    render(<LoginSetup />);
    expect(
      screen.getByRole("button", { name: "비밀번호 찾기" }),
    ).toBeInTheDocument();
  });

  it("calls onRememberChange when checkbox toggles", async () => {
    const onRememberChange = vi.fn();
    render(<LoginSetup onRememberChange={onRememberChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onRememberChange).toHaveBeenCalledWith(false);
  });

  it("calls onForgotClick when the forgot button is clicked", async () => {
    const onForgotClick = vi.fn();
    render(<LoginSetup onForgotClick={onForgotClick} />);
    await userEvent.click(
      screen.getByRole("button", { name: "비밀번호 찾기" }),
    );
    expect(onForgotClick).toHaveBeenCalledTimes(1);
  });

  it("renders custom labels", () => {
    render(
      <LoginSetup rememberLabel="자동 로그인" forgotLabel="비밀번호 재설정" />,
    );
    expect(screen.getByText("자동 로그인")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "비밀번호 재설정" }),
    ).toBeInTheDocument();
  });
});
