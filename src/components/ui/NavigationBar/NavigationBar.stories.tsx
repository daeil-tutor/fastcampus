import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { NavigationBar } from "./NavigationBar";

const meta = {
  title: "UI/NavigationBar",
  component: NavigationBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=781-5852",
    },
  },
  argTypes: {
    authState: {
      control: { type: "radio" },
      options: ["login", "logout"],
      description:
        "인증 상태. login이면 로그아웃 버튼, logout이면 로그인 버튼 표시",
    },
    activeCategoryIndex: {
      control: { type: "number", min: 0 },
      description: "선택된 카테고리 인덱스",
    },
  },
} satisfies Meta<typeof NavigationBar>;

export default meta;
type Story = StoryObj<typeof meta>;

// 피그마 원본: 로그아웃 상태 (로그인 버튼 표시)
export const LoggedOut: Story = {
  args: {
    activeCategoryIndex: 0,
    authState: "logout",
  },
};

// 피그마 원본: 로그인 상태 (로그아웃 버튼 표시)
export const LoggedIn: Story = {
  args: {
    activeCategoryIndex: 0,
    authState: "login",
  },
};

// 인터랙티브: 버튼 클릭으로 로그인/로그아웃 토글
function InteractiveTemplate() {
  const [authState, setAuthState] = useState<"login" | "logout">("logout");

  return (
    <NavigationBar
      activeCategoryIndex={0}
      authState={authState}
      onAuthClick={() =>
        setAuthState((prev) => (prev === "login" ? "logout" : "login"))
      }
    />
  );
}

export const Interactive: Story = {
  render: () => <InteractiveTemplate />,
  args: {
    activeCategoryIndex: 0,
    authState: "logout",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const loginButton = canvas.getByRole("button", { name: "로그인" });
    await expect(loginButton).toBeInTheDocument();
    await userEvent.click(loginButton);

    const logoutButton = canvas.getByRole("button", { name: "로그아웃" });
    await expect(logoutButton).toBeInTheDocument();
  },
};
