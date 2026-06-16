import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const meta = {
  title: "UI/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb?node-id=783:4211",
    },
  },
  argTypes: {
    width: {
      control: { type: "number" },
      description: "로고 너비 (px)",
    },
    height: {
      control: { type: "number" },
      description: "로고 높이 (px)",
    },
    "aria-label": {
      control: "text",
      description: "접근성 레이블",
    },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const logo = canvas.getByRole("img", { name: "FigmaPedia" });
    await expect(logo).toBeInTheDocument();
  },
};

export const Small: Story = {
  args: {
    width: 93,
    height: 19,
  },
  name: "Small (50%)",
};

export const Large: Story = {
  args: {
    width: 372,
    height: 76,
  },
  name: "Large (200%)",
};
