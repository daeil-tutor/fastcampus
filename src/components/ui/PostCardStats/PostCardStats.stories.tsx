import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PostCardStats } from "./PostCardStats";

const meta = {
  title: "UI/PostCardStats",
  component: PostCardStats,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=783-2846",
    },
    layout: "padded",
  },
  argTypes: {
    viewcount: { control: "text", description: "조회수" },
    likecount: { control: "text", description: "좋아요 수" },
  },
} satisfies Meta<typeof PostCardStats>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default",
  args: {
    viewcount: "128",
    likecount: "32",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("128")).toBeInTheDocument();
    await expect(canvas.getByText("32")).toBeInTheDocument();
  },
};

export const Zero: Story = {
  name: "Zero counts",
  args: {
    viewcount: "0",
    likecount: "0",
  },
};
