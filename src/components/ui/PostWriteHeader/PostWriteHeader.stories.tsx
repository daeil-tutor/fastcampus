import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PostWriteHeader } from "./PostWriteHeader";

const meta = {
  title: "UI/PostWriteHeader",
  component: PostWriteHeader,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/?node-id=764-2338",
    },
    layout: "padded",
  },
  argTypes: {
    title: { control: "text" },
    subtitle: { control: "text" },
    className: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "840px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PostWriteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "게시글 쓰기" }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByText("건전한 커뮤니티를 위해 바른말 고운말을 씁시다."),
    ).toBeInTheDocument();
  },
};

export const CustomCopy: Story = {
  name: "Custom title/subtitle",
  args: {
    title: "공지사항 작성",
    subtitle: "신중하게 작성해주세요.",
  },
};
