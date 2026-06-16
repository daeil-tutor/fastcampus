import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "@storybook/test";
import { TitleInput } from "./TitleInput";

const meta = {
  title: "UI/TitleInput",
  component: TitleInput,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=783-3924",
    },
    layout: "padded",
  },
  argTypes: {
    label: { control: "text", description: "라벨 텍스트" },
    placeholder: { control: "text", description: "placeholder" },
    helperText: { control: "text", description: "보조 설명 텍스트" },
    error: {
      control: "text",
      description: "에러 메시지 (있으면 에러 상태)",
    },
    disabled: { control: "boolean" },
    type: {
      control: "radio",
      options: ["text", "email", "password"],
    },
    autoFocus: { control: "boolean" },
    value: { control: "text" },
    onChange: { control: false },
    className: { control: false },
    id: { control: false },
    name: { control: false },
  },
  args: {
    label: "label",
    placeholder: "placeholder",
  },
} satisfies Meta<typeof TitleInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "이메일",
    placeholder: "이메일을 입력하세요",
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("이메일");

    await expect(input).toBeInTheDocument();
    await expect(input).toHaveAttribute("placeholder", "이메일을 입력하세요");
    await expect(input).not.toBeDisabled();

    await userEvent.type(input, "abc");
    if (args.onChange) {
      await expect(args.onChange).toHaveBeenCalled();
    }
  },
};

export const Focused: Story = {
  name: "Focused (autoFocus)",
  args: {
    label: "이메일",
    placeholder: "이메일을 입력하세요",
    helperText: "포커스되면 보더와 헬퍼 텍스트가 파란색으로 변합니다",
    autoFocus: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("이메일");
    await expect(input).toHaveFocus();
  },
};

export const Error: Story = {
  args: {
    label: "이메일",
    placeholder: "이메일을 입력하세요",
    value: "not-an-email",
    error: "이메일 형식이 올바르지 않습니다",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("이메일");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(
      canvas.getByText("이메일 형식이 올바르지 않습니다"),
    ).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: {
    label: "이메일",
    placeholder: "이메일을 입력하세요",
    helperText: "이 필드는 비활성화되어 있습니다",
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("이메일");
    await expect(input).toBeDisabled();
  },
};

export const WithHelperText: Story = {
  args: {
    label: "비밀번호",
    placeholder: "8자 이상 입력하세요",
    helperText: "영문, 숫자, 특수문자를 포함해야 합니다",
    type: "password",
  },
};

export const Email: Story = {
  args: {
    label: "이메일",
    placeholder: "you@example.com",
    type: "email",
  },
};

export const Password: Story = {
  args: {
    label: "비밀번호",
    placeholder: "비밀번호를 입력하세요",
    type: "password",
  },
};

export const Controlled: Story = {
  name: "Controlled (interactive)",
  render: function ControlledStory(args) {
    const [val, setVal] = useState("");
    return (
      <TitleInput
        {...args}
        value={val}
        onChange={(v) => setVal(v)}
        helperText={`현재 입력 길이: ${val.length}자`}
      />
    );
  },
  args: {
    label: "제목",
    placeholder: "제목을 입력하세요",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("제목");
    await userEvent.type(input, "Hello");
    await expect(input).toHaveValue("Hello");
  },
};

export const AllStates: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-24)",
        padding: "var(--spacing-16)",
        width: "100%",
      }}
    >
      <TitleInput
        label="Default"
        placeholder="placeholder"
        helperText="기본 헬퍼 텍스트"
      />
      <TitleInput
        label="Focus (autoFocus)"
        placeholder="placeholder"
        helperText="포커스 상태 헬퍼 텍스트"
        autoFocus
      />
      <TitleInput
        label="Error"
        placeholder="placeholder"
        value="invalid"
        error="에러 메시지입니다"
      />
      <TitleInput
        label="Disabled"
        placeholder="placeholder"
        helperText="비활성화 헬퍼 텍스트"
        disabled
      />
    </div>
  ),
};
