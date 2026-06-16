import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "@storybook/test";
import { LoginSign } from "./LoginSign";

const meta = {
  title: "UI/LoginSign",
  component: LoginSign,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=783-4161",
    },
    layout: "padded",
  },
  argTypes: {
    message: { control: "text", description: "회원가입 유도 메시지" },
    actionLabel: { control: "text", description: "버튼 라벨" },
    onAction: { control: false },
    className: { control: false },
  },
  args: {},
} satisfies Meta<typeof LoginSign>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onAction: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText("아직 피그마피디아 회원이 아니세요?"),
    ).toBeInTheDocument();

    const button = canvas.getByRole("button", { name: "회원가입" });
    await expect(button).toBeInTheDocument();

    await userEvent.click(button);
    if (args.onAction) {
      await expect(args.onAction).toHaveBeenCalled();
    }
  },
};

export const CustomCopy: Story = {
  args: {
    message: "처음 오셨나요?",
    actionLabel: "가입하기",
    onAction: fn(),
  },
};
