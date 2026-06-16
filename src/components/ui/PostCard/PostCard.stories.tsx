import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PostCard } from "./PostCard";

const meta = {
  title: "UI/PostCard",
  component: PostCard,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=137-1364",
    },
    layout: "padded",
  },
  argTypes: {
    title: { control: "text" },
    preview: { control: "text" },
    timeAgo: { control: "text" },
    showThum: { control: "boolean" },
    viewcount: { control: "text" },
    likecount: { control: "text" },
  },
} satisfies Meta<typeof PostCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default (썸네일 포함)",
  args: {
    title: "피그마 커뮤니티는 역시 피그마피디아",
    preview:
      "피그마 커뮤니티에서 유용한 리소스를 찾고 있다면 피그마피디아를 꼭 방문해보세요. 다양한 플러그인과 템플릿이 준비되어 있습니다.",
    timeAgo: "1분 전",
    showThum: true,
    chips: [
      { type: "notice", label: "공지" },
      { type: "category", label: "피그마" },
    ],
    viewcount: "128",
    likecount: "32",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText("피그마 커뮤니티는 역시 피그마피디아"),
    ).toBeInTheDocument();
    await expect(canvas.getByText("1분 전")).toBeInTheDocument();
    await expect(canvas.getByText("128")).toBeInTheDocument();
  },
};

export const NoThumbnail: Story = {
  name: "썸네일 없음",
  args: {
    title: "디자인 시스템 구축 후기",
    preview: "6개월간의 디자인 시스템 구축 과정을 공유합니다.",
    timeAgo: "3시간 전",
    showThum: false,
    chips: [{ type: "category", label: "디자인" }],
    viewcount: "56",
    likecount: "8",
  },
};

export const NoChips: Story = {
  name: "칩 없음",
  args: {
    title: "칩이 없는 포스트 카드",
    preview: "카테고리 분류 없이 작성된 게시글입니다.",
    timeAgo: "5분 전",
    showThum: true,
    chips: [],
    viewcount: "12",
    likecount: "2",
  },
};
