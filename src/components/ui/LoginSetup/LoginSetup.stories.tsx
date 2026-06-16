import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "@storybook/test";
import { LoginSetup } from "./LoginSetup";

const meta = {
  title: "UI/LoginSetup",
  component: LoginSetup,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=783-4159",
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
    className: { control: false },
  },
  args: {},
} satisfies Meta<typeof LoginSetup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onRememberChange: fn(),
    onForgotClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const checkbox = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(checkbox).toBeInTheDocument();
    await expect(checkbox.checked).toBe(true);

    const forgotButton = canvas.getByRole("button", { name: "비밀번호 찾기" });
    await expect(forgotButton).toBeInTheDocument();

    await userEvent.click(forgotButton);
    if (args.onForgotClick) {
      await expect(args.onForgotClick).toHaveBeenCalled();
    }

    await userEvent.click(checkbox);
    if (args.onRememberChange) {
      await expect(args.onRememberChange).toHaveBeenCalledWith(false);
    }
  },
};

export const Unchecked: Story = {
  args: {
    defaultRememberChecked: false,
    onRememberChange: fn(),
    onForgotClick: fn(),
  },
};

export const Controlled: Story = {
  name: "Controlled (interactive)",
  render: function ControlledStory(args) {
    const [checked, setChecked] = useState(true);
    return (
      <LoginSetup
        {...args}
        rememberChecked={checked}
        onRememberChange={(next) => setChecked(next)}
      />
    );
  },
};

export const CustomCopy: Story = {
  args: {
    rememberLabel: "자동 로그인",
    forgotLabel: "비밀번호 재설정",
    defaultRememberChecked: false,
  },
};
