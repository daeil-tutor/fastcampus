import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginGoogle } from "./LoginGoogle";

describe("LoginGoogle", () => {
  it("renders default label", () => {
    render(<LoginGoogle />);
    expect(
      screen.getByRole("button", { name: /구글로 로그인 하기/ }),
    ).toBeInTheDocument();
  });

  it("renders custom label", () => {
    render(<LoginGoogle label="Google로 계속하기" />);
    expect(
      screen.getByRole("button", { name: /Google로 계속하기/ }),
    ).toBeInTheDocument();
  });

  it("invokes onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<LoginGoogle onClick={onClick} />);
    await userEvent.click(
      screen.getByRole("button", { name: /구글로 로그인 하기/ }),
    );
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
