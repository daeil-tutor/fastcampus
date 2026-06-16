import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { SortTab } from "./SortTab";

const meta = {
  title: "UI/SortTab",
  component: SortTab,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=137:1746",
    },
    layout: "padded",
  },
  argTypes: {
    activeIndex: {
      control: { type: "number", min: 0 },
      description: "선택된 탭 인덱스",
    },
  },
} satisfies Meta<typeof SortTab>;

export default meta;
type Story = StoryObj<typeof meta>;

const DEFAULT_ITEMS = [
  { label: "최신글" },
  { label: "인기글" },
  { label: "추천글" },
];

export const FirstActive: Story = {
  name: "첫 번째 탭 선택",
  args: {
    items: DEFAULT_ITEMS,
    activeIndex: 0,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const firstButton = canvas.getByText("최신글").closest("button");
    await expect(firstButton).toHaveAttribute("aria-pressed", "true");
    const secondButton = canvas.getByText("인기글").closest("button");
    await expect(secondButton).toHaveAttribute("aria-pressed", "false");
  },
};

export const SecondActive: Story = {
  name: "두 번째 탭 선택",
  args: {
    items: DEFAULT_ITEMS,
    activeIndex: 1,
  },
};

export const Clickable: Story = {
  name: "탭 클릭",
  args: {
    items: DEFAULT_ITEMS,
    activeIndex: 0,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const secondTab = canvas.getByText("인기글");
    await userEvent.click(secondTab);
    await expect(secondTab).toBeInTheDocument();
  },
};
