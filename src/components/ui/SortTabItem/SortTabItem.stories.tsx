import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { SortTabItem } from "./SortTabItem";

const meta = {
  title: "UI/SortTabItem",
  component: SortTabItem,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=137:1757",
    },
    layout: "padded",
  },
  argTypes: {
    state: {
      control: "radio",
      options: ["default", "select"],
      description: "탭 아이템 상태",
    },
    text: {
      control: "text",
      description: "탭 텍스트",
    },
  },
} satisfies Meta<typeof SortTabItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default",
  args: {
    state: "default",
    text: "인기글",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const item = canvas.getByText("인기글");
    await expect(item).toBeInTheDocument();
    await expect(item.closest("button")).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  },
};

export const Select: Story = {
  name: "Select",
  args: {
    state: "select",
    text: "최신글",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const item = canvas.getByText("최신글");
    await expect(item).toBeInTheDocument();
    await expect(item.closest("button")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
};

export const Clickable: Story = {
  name: "Clickable (클릭 이벤트)",
  args: {
    state: "default",
    text: "인기글",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await userEvent.click(button);
    await expect(button).toBeInTheDocument();
  },
};
