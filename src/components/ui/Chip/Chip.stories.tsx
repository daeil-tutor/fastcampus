import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Chip } from "./Chip";

const meta = {
  title: "UI/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=781-5287",
    },
    layout: "padded",
  },
  argTypes: {
    type: {
      control: "radio",
      options: ["category", "notice"],
      description: "칩 유형",
    },
    label: {
      control: "text",
      description: "칩 레이블",
    },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Category: Story = {
  name: "Category",
  args: {
    type: "category",
    label: "카테고리",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByText("카테고리");
    await expect(chip).toBeInTheDocument();
  },
};

export const Notice: Story = {
  name: "Notice",
  args: {
    type: "notice",
    label: "공지",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByText("공지");
    await expect(chip).toBeInTheDocument();
  },
};
