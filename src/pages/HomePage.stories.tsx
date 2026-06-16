import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { HomePage } from "./HomePage";

const meta = {
  title: "Pages/HomePage",
  component: HomePage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/?node-id=2098-567",
    },
  },
  argTypes: {
    className: { control: false },
  },
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default (로그아웃 상태)",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "전체 게시글" }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole("button", { name: "로그인" }),
    ).toBeInTheDocument();
    await expect(canvas.getAllByText("공지사항").length).toBeGreaterThan(0);
    await expect(canvas.getAllByText("디자인").length).toBeGreaterThan(0);
  },
};
