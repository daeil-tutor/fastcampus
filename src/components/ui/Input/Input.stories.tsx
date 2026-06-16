import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { Input } from "./Input";

const meta = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/?node-id=764-2345",
    },
    layout: "padded",
  },
  argTypes: {
    value: { control: "text", description: "입력값 (controlled)" },
    placeholder: { control: "text", description: "placeholder 텍스트" },
    disabled: { control: "boolean", description: "비활성화 여부" },
    type: {
      control: "radio",
      options: ["text", "email", "password"],
      description: "입력 타입",
    },
    className: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "840px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "제목을 입력해주세요.",
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText("제목을 입력해주세요.");
    await expect(input).toBeInTheDocument();
    await userEvent.type(input, "안녕");
    if (args.onChange) {
      await expect(args.onChange).toHaveBeenCalled();
    }
  },
};

export const Filled: Story = {
  args: {
    value: "안녕하세요, 게시글 제목입니다",
    placeholder: "제목을 입력해주세요.",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "제목을 입력해주세요.",
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText("제목을 입력해주세요.");
    await expect(input).toBeDisabled();
  },
};

export const Controlled: Story = {
  name: "Controlled (live)",
  render: (args) => {
    const ControlledInput = () => {
      const [val, setVal] = useState("");
      return <Input {...args} value={val} onChange={setVal} />;
    };
    return <ControlledInput />;
  },
  args: { placeholder: "타이핑해보세요" },
};
