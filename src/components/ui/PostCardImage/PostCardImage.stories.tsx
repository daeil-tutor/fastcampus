import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PostCardImage } from "./PostCardImage";

const meta = {
  title: "UI/PostCardImage",
  component: PostCardImage,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=783-7868",
    },
  },
  argTypes: {
    type: {
      control: { type: "select" },
      options: [1, 2, 3, 4, 5, 6],
      description: "표시할 이미지 종류 (1~6)",
    },
    alt: {
      control: "text",
      description: "이미지 대체 텍스트",
    },
  },
} satisfies Meta<typeof PostCardImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Type1: Story = {
  args: { type: 1, alt: "포스트 카드 이미지 1" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("alt", "포스트 카드 이미지 1");
  },
};

export const Type2: Story = {
  args: { type: 2, alt: "포스트 카드 이미지 2" },
};

export const Type3: Story = {
  args: { type: 3, alt: "포스트 카드 이미지 3" },
};

export const Type4: Story = {
  args: { type: 4, alt: "포스트 카드 이미지 4" },
};

export const Type5: Story = {
  args: { type: 5, alt: "포스트 카드 이미지 5" },
};

export const Type6: Story = {
  args: { type: 6, alt: "포스트 카드 이미지 6" },
};

export const AllVariants: Story = {
  render: () => (
    <div
      style={{ display: "flex", gap: "var(--spacing-16)", flexWrap: "wrap" }}
    >
      {([1, 2, 3, 4, 5, 6] as const).map((type) => (
        <PostCardImage
          key={type}
          type={type}
          alt={`포스트 카드 이미지 ${type}`}
        />
      ))}
    </div>
  ),
};
