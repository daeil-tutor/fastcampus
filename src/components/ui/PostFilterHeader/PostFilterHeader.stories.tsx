import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { PostFilterHeader } from "./PostFilterHeader";

const meta = {
  title: "UI/PostFilterHeader",
  component: PostFilterHeader,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/?node-id=764-2375",
    },
    layout: "padded",
  },
  argTypes: {
    title: { control: "text" },
    activeSortIndex: { control: { type: "number", min: 0, max: 1 } },
    searchPlaceholder: { control: "text" },
    writeLabel: { control: "text" },
    className: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "840px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PostFilterHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

const DEFAULT_SORT_ITEMS = [{ label: "최신글" }, { label: "인기글" }];

export const Default: Story = {
  name: "Default (최신글 활성)",
  args: {
    sortItems: DEFAULT_SORT_ITEMS,
    activeSortIndex: 0,
    onSortChange: fn(),
    onSearchChange: fn(),
    onWriteClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "전체 게시글" }),
    ).toBeInTheDocument();
    const writeBtn = canvas.getByRole("button", { name: "글쓰기" });
    await userEvent.click(writeBtn);
    if (args.onWriteClick) {
      await expect(args.onWriteClick).toHaveBeenCalledTimes(1);
    }
  },
};

export const PopularActive: Story = {
  name: "인기글 활성",
  args: {
    sortItems: DEFAULT_SORT_ITEMS,
    activeSortIndex: 1,
  },
};

export const Controlled: Story = {
  name: "Controlled (live)",
  render: (args) => {
    const Live = () => {
      const [idx, setIdx] = useState(0);
      const [search, setSearch] = useState("");
      return (
        <PostFilterHeader
          {...args}
          activeSortIndex={idx}
          onSortChange={setIdx}
          searchValue={search}
          onSearchChange={setSearch}
        />
      );
    };
    return <Live />;
  },
  args: { sortItems: DEFAULT_SORT_ITEMS, activeSortIndex: 0 },
};
