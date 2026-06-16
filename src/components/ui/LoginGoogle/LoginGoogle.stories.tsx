import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "@storybook/test";
import { LoginGoogle } from "./LoginGoogle";

const meta = {
  title: "UI/LoginGoogle",
  component: LoginGoogle,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/?node-id=783-4199",
    },
    layout: "padded",
  },
  argTypes: {
    label: { control: "text", description: "버튼 라벨" },
    onClick: { control: false },
    className: { control: false },
  },
  args: {},
  decorators: [
    (Story) => (
      <div style={{ width: 345 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LoginGoogle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const button = canvas.getByRole("button", { name: /구글로 로그인 하기/ });
    await expect(button).toBeInTheDocument();

    await userEvent.click(button);
    if (args.onClick) {
      await expect(args.onClick).toHaveBeenCalled();
    }
  },
};

export const CustomLabel: Story = {
  args: {
    label: "Google로 계속하기",
    onClick: fn(),
  },
};
