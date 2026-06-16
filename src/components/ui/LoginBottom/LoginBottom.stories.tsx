import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "@storybook/test";
import { LoginBottom } from "./LoginBottom";

const meta = {
  title: "UI/LoginBottom",
  component: LoginBottom,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=781-5042",
    },
    layout: "padded",
  },
  argTypes: {
    rememberLabel: { control: "text" },
    rememberChecked: { control: "boolean" },
    defaultRememberChecked: { control: "boolean" },
    onRememberChange: { control: false },
    forgotLabel: { control: "text" },
    onForgotClick: { control: false },
    signMessage: { control: "text" },
    signActionLabel: { control: "text" },
    onSignAction: { control: false },
    className: { control: false },
  },
  args: {},
} satisfies Meta<typeof LoginBottom>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onRememberChange: fn(),
    onForgotClick: fn(),
    onSignAction: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const checkbox = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(checkbox.checked).toBe(true);

    await expect(
      canvas.getByRole("button", { name: "비밀번호 찾기" }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByText("아직 피그마피디아 회원이 아니세요?"),
    ).toBeInTheDocument();

    const signButton = canvas.getByRole("button", { name: "회원가입" });
    await userEvent.click(signButton);
    if (args.onSignAction) {
      await expect(args.onSignAction).toHaveBeenCalled();
    }
  },
};

export const Unchecked: Story = {
  args: {
    defaultRememberChecked: false,
  },
};

export const CustomCopy: Story = {
  args: {
    rememberLabel: "자동 로그인",
    forgotLabel: "비밀번호 재설정",
    signMessage: "처음 오셨나요?",
    signActionLabel: "가입하기",
  },
};
