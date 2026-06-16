import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Date } from "./Date";

const meta = {
  title: "UI/Date",
  component: Date,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/?node-id=781-5082",
    },
    layout: "padded",
  },
  argTypes: {
    value: {
      control: "text",
      description: "Date 객체 또는 이미 포맷된 문자열",
    },
    format: {
      control: "radio",
      options: ["YY.MM.DD", "YYYY.MM.DD"],
      description: "출력 포맷",
    },
    className: { control: false },
  },
} satisfies Meta<typeof Date>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default (YY.MM.DD)",
  args: {
    value: "26.05.06",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("26.05.06")).toBeInTheDocument();
  },
};

export const FromDateObject: Story = {
  name: "From Date Object",
  args: {
    value: new globalThis.Date(2026, 4, 6),
    format: "YY.MM.DD",
  },
};

export const FullYear: Story = {
  name: "YYYY.MM.DD",
  args: {
    value: new globalThis.Date(2026, 4, 6),
    format: "YYYY.MM.DD",
  },
};
