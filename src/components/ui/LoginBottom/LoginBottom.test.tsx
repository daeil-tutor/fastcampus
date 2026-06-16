import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginBottom } from "./LoginBottom";

describe("LoginBottom", () => {
  it("renders Setup and Sign sub-sections by default", () => {
    render(<LoginBottom />);

    expect(screen.getByText("로그인 유지")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "비밀번호 찾기" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("아직 피그마피디아 회원이 아니세요?"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "회원가입" }),
    ).toBeInTheDocument();
  });

  it("invokes onSignAction when the sign-up button is clicked", async () => {
    const onSignAction = vi.fn();
    render(<LoginBottom onSignAction={onSignAction} />);
    await userEvent.click(screen.getByRole("button", { name: "회원가입" }));
    expect(onSignAction).toHaveBeenCalledTimes(1);
  });

  it("invokes onForgotClick when the forgot button is clicked", async () => {
    const onForgotClick = vi.fn();
    render(<LoginBottom onForgotClick={onForgotClick} />);
    await userEvent.click(
      screen.getByRole("button", { name: "비밀번호 찾기" }),
    );
    expect(onForgotClick).toHaveBeenCalledTimes(1);
  });

  it("invokes onRememberChange when the checkbox toggles", async () => {
    const onRememberChange = vi.fn();
    render(<LoginBottom onRememberChange={onRememberChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onRememberChange).toHaveBeenCalledWith(false);
  });
});
