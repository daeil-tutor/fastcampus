import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContentInputContainer } from "./ContentInputContainer";

describe("ContentInputContainer", () => {
  it("textarea를 렌더링한다", () => {
    render(<ContentInputContainer />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("기본 placeholder가 적용된다", () => {
    render(<ContentInputContainer />);
    expect(
      screen.getByPlaceholderText("게시글 내용을 입력해주세요."),
    ).toBeInTheDocument();
  });

  it("value prop이 적용된다", () => {
    render(<ContentInputContainer value="hello" onChange={() => {}} />);
    expect(screen.getByRole("textbox")).toHaveValue("hello");
  });

  it("onChange가 호출된다", async () => {
    const handleChange = vi.fn();
    render(<ContentInputContainer onChange={handleChange} />);
    await userEvent.type(screen.getByRole("textbox"), "a");
    expect(handleChange).toHaveBeenCalledWith("a");
  });

  it("state='empty'일 때 PostImage가 렌더링되지 않는다", () => {
    render(<ContentInputContainer state="empty" imageType={1} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("state='filled' + imageType이 있을 때 이미지가 렌더링된다", () => {
    render(
      <ContentInputContainer state="filled" imageType={1} imageAlt="post" />,
    );
    expect(screen.getByAltText("post")).toBeInTheDocument();
  });

  it("state='filled'여도 imageType이 없으면 이미지가 렌더링되지 않는다", () => {
    render(<ContentInputContainer state="filled" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("disabled=true일 때 textarea가 비활성화된다", () => {
    render(<ContentInputContainer disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("className prop이 컨테이너에 적용된다", () => {
    const { container } = render(<ContentInputContainer className="custom" />);
    expect(container.firstChild).toHaveClass("custom");
  });
});
