import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Toolbar } from "./Toolbar";

const meta = {
  title: "UI/Toolbar",
  component: Toolbar,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=137:1356",
    },
    layout: "padded",
  },
  argTypes: {
    activeSortIndex: {
      control: { type: "number", min: 0 },
      description: "선택된 정렬 탭 인덱스",
    },
    searchPlaceholder: {
      control: "text",
      description: "검색 placeholder",
    },
  },
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

const DEFAULT_SORT_ITEMS = [
  { label: "최신글" },
  { label: "인기글" },
  { label: "추천글" },
];

export const Default: Story = {
  name: "Default",
  args: {
    sortItems: DEFAULT_SORT_ITEMS,
    activeSortIndex: 0,
    searchPlaceholder: "제목, 내용, 작성자",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("최신글")).toBeInTheDocument();
    await expect(canvas.getByText("인기글")).toBeInTheDocument();
    await expect(canvas.getByRole("textbox")).toBeInTheDocument();
  },
};

export const SecondTabActive: Story = {
  name: "두 번째 탭 선택",
  args: {
    sortItems: DEFAULT_SORT_ITEMS,
    activeSortIndex: 1,
  },
};

export const WithSearch: Story = {
  name: "검색어 입력",
  args: {
    sortItems: DEFAULT_SORT_ITEMS,
    activeSortIndex: 0,
    searchPlaceholder: "제목, 내용, 작성자",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.click(input);
    await userEvent.type(input, "React");
    await expect(input).toHaveValue("React");
  },
};
