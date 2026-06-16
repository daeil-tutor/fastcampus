import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "UI/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=783-4142",
    },
    layout: "padded",
  },
  argTypes: {
    checked: { control: "boolean" },
    defaultChecked: { control: "boolean" },
    disabled: { control: "boolean" },
    label: { control: "text" },
    onChange: { control: false },
    className: { control: false },
    id: { control: false },
    name: { control: false },
    value: { control: false },
  },
  args: {},
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  name: "Unchecked (state=off)",
  args: {
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;

    await expect(input).toBeInTheDocument();
    await expect(input.checked).toBe(false);

    await userEvent.click(input);

    if (args.onChange) {
      await expect(args.onChange).toHaveBeenCalledWith(true);
    }
  },
};

export const Checked: Story = {
  name: "Checked (state=on)",
  args: {
    defaultChecked: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(input.checked).toBe(true);
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(input).toBeDisabled();
  },
};

export const DisabledChecked: Story = {
  args: {
    disabled: true,
    defaultChecked: true,
  },
};

export const WithLabel: Story = {
  args: {
    label: "이용약관에 동의합니다",
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const label = canvas.getByText("이용약관에 동의합니다");
    await userEvent.click(label);
    if (args.onChange) {
      await expect(args.onChange).toHaveBeenCalledWith(true);
    }
  },
};

export const Controlled: Story = {
  name: "Controlled (interactive)",
  render: function ControlledStory(args) {
    const [checked, setChecked] = useState(false);
    return (
      <Checkbox
        {...args}
        label={`현재: ${checked ? "체크됨" : "체크 안됨"}`}
        checked={checked}
        onChange={(next) => setChecked(next)}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;

    await expect(input.checked).toBe(false);
    await userEvent.click(input);
    await expect(input.checked).toBe(true);
    await userEvent.click(input);
    await expect(input.checked).toBe(false);
  },
};

export const AllStates: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-16)",
        padding: "var(--spacing-16)",
      }}
    >
      <div style={{ display: "flex", gap: "var(--spacing-24)" }}>
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" defaultChecked />
      </div>
      <div style={{ display: "flex", gap: "var(--spacing-24)" }}>
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled Checked" disabled defaultChecked />
      </div>
    </div>
  ),
};
