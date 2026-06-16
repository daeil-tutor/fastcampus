import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Divider } from "./Divider";

const meta = {
  title: "UI/Divider",
  component: Divider,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=137-1362",
    },
    layout: "padded",
  },
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
      description: "구분선 방향",
    },
    label: {
      control: "text",
      description: "구분선 중앙 텍스트",
    },
    className: {
      control: false,
    },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Horizontal (기본)",
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <div style={{ padding: "16px", width: "600px" }}>
      <p style={{ color: "var(--color-text-primary)", marginBottom: "0" }}>
        위 영역
      </p>
      <Divider {...args} />
      <p style={{ color: "var(--color-text-primary)", marginTop: "0" }}>
        아래 영역
      </p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const separator = canvas.getByRole("separator");
    await expect(separator).toBeInTheDocument();
    await expect(separator).toHaveAttribute("aria-orientation", "horizontal");
  },
};

export const Vertical: Story = {
  name: "Vertical (수직)",
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        height: "48px",
        padding: "0 16px",
      }}
    >
      <span style={{ color: "var(--color-text-primary)" }}>좌측</span>
      <Divider {...args} />
      <span style={{ color: "var(--color-text-primary)" }}>우측</span>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const separator = canvas.getByRole("separator");
    await expect(separator).toBeInTheDocument();
    await expect(separator).toHaveAttribute("aria-orientation", "vertical");
  },
};

export const WithLabel: Story = {
  name: "With Label (중앙 텍스트)",
  args: {
    orientation: "horizontal",
    label: "OR",
  },
  render: (args) => (
    <div style={{ padding: "16px", width: "600px" }}>
      <Divider {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const label = canvas.getByText("OR");
    await expect(label).toBeInTheDocument();
  },
};

export const AllVariants: Story = {
  name: "All Variants",
  render: () => (
    <div
      style={{
        width: "600px",
        display: "flex",
        flexDirection: "column",
        gap: "0",
      }}
    >
      <p
        style={{
          color: "var(--color-text-secondary)",
          fontSize: "var(--font-size-12)",
          margin: "0 0 4px",
        }}
      >
        Horizontal
      </p>
      <Divider orientation="horizontal" />

      <p
        style={{
          color: "var(--color-text-secondary)",
          fontSize: "var(--font-size-12)",
          margin: "16px 0 4px",
        }}
      >
        With Label
      </p>
      <Divider orientation="horizontal" label="OR" />

      <p
        style={{
          color: "var(--color-text-secondary)",
          fontSize: "var(--font-size-12)",
          margin: "16px 0 4px",
        }}
      >
        Vertical
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: "40px",
          gap: "var(--spacing-12)",
        }}
      >
        <span
          style={{
            color: "var(--color-text-primary)",
            fontSize: "var(--font-size-14)",
          }}
        >
          Left
        </span>
        <Divider orientation="vertical" />
        <span
          style={{
            color: "var(--color-text-primary)",
            fontSize: "var(--font-size-14)",
          }}
        >
          Right
        </span>
      </div>
    </div>
  ),
};
