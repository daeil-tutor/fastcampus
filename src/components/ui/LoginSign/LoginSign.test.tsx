import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginSign } from "./LoginSign";

describe("LoginSign", () => {
  it("renders default message and action label", () => {
    render(<LoginSign />);
    expect(
      screen.getByText("아직 피그마피디아 회원이 아니세요?"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "회원가입" }),
    ).toBeInTheDocument();
  });

  it("renders custom message and label", () => {
    render(<LoginSign message="환영합니다" actionLabel="가입" />);
    expect(screen.getByText("환영합니다")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "가입" })).toBeInTheDocument();
  });

  it("invokes onAction when the button is clicked", async () => {
    const onAction = vi.fn();
    render(<LoginSign onAction={onAction} />);
    await userEvent.click(screen.getByRole("button", { name: "회원가입" }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
