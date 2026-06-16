import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { NavigationBar, CategoryItem } from "./NavigationBar";

const SAMPLE_CATEGORIES = ["커뮤니티", "질문", "스터디", "자유게시판"];

describe("CategoryItem", () => {
  it("default 상태일 때 비활성 색상 스타일을 갖는다", () => {
    render(<CategoryItem label="커뮤니티" state="default" />);
    const label = screen.getByText("커뮤니티");
    expect(label).toBeInTheDocument();
    expect(label).toHaveStyle({
      color: "var(--color-text-disabled)",
    });
  });

  it("selected 상태일 때 활성 색상 스타일을 갖는다", () => {
    render(<CategoryItem label="커뮤니티" state="selected" />);
    const label = screen.getByText("커뮤니티");
    expect(label).toHaveStyle({
      color: "var(--color-text-primary)",
    });
  });

  it("클릭 시 onClick 핸들러가 호출된다", () => {
    const handleClick = vi.fn();
    render(
      <CategoryItem label="커뮤니티" state="default" onClick={handleClick} />,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

describe("NavigationBar", () => {
  it("categories 배열 모두 렌더링된다", () => {
    render(
      <NavigationBar
        categories={SAMPLE_CATEGORIES}
        activeCategoryIndex={0}
        authState="logout"
      />,
    );
    SAMPLE_CATEGORIES.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it("activeCategoryIndex에 해당하는 카테고리가 selected 상태로 렌더링된다", () => {
    render(
      <NavigationBar
        categories={SAMPLE_CATEGORIES}
        activeCategoryIndex={1}
        authState="logout"
      />,
    );
    const selectedButton = screen.getByText("질문").closest("button");
    expect(selectedButton).toHaveStyle({
      borderBottomColor: "var(--color-interactive-primary)",
    });
  });

  it("authState='logout'이면 '로그인' 버튼이 표시된다", () => {
    render(
      <NavigationBar
        categories={SAMPLE_CATEGORIES}
        activeCategoryIndex={0}
        authState="logout"
      />,
    );
    expect(screen.getByRole("button", { name: "로그인" })).toBeInTheDocument();
  });

  it("authState='login'이면 '로그아웃' 버튼이 표시된다", () => {
    render(
      <NavigationBar
        categories={SAMPLE_CATEGORIES}
        activeCategoryIndex={0}
        authState="login"
      />,
    );
    expect(
      screen.getByRole("button", { name: "로그아웃" }),
    ).toBeInTheDocument();
  });

  it("카테고리 클릭 시 onCategoryClick이 올바른 인덱스와 함께 호출된다", () => {
    const handleCategoryClick = vi.fn();
    render(
      <NavigationBar
        categories={SAMPLE_CATEGORIES}
        activeCategoryIndex={0}
        authState="logout"
        onCategoryClick={handleCategoryClick}
      />,
    );
    fireEvent.click(screen.getByText("스터디"));
    expect(handleCategoryClick).toHaveBeenCalledWith(2);
  });

  it("인증 버튼 클릭 시 onAuthClick이 호출된다", () => {
    const handleAuthClick = vi.fn();
    render(
      <NavigationBar
        categories={SAMPLE_CATEGORIES}
        activeCategoryIndex={0}
        authState="logout"
        onAuthClick={handleAuthClick}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "로그인" }));
    expect(handleAuthClick).toHaveBeenCalledTimes(1);
  });

  it("nav 요소로 렌더링된다", () => {
    render(
      <NavigationBar
        categories={SAMPLE_CATEGORIES}
        activeCategoryIndex={0}
        authState="logout"
      />,
    );
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
});
