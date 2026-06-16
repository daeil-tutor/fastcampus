import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=781-5374",
    },
    layout: "padded",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "core",
        "core-light",
        "mono",
        "mono-light",
        "warning",
        "warning-light",
        "outline",
      ],
      description: "버튼 스타일 변형",
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "버튼 크기",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 여부",
    },
    iconOnly: {
      control: "boolean",
      description: "아이콘 전용 버튼 (Figma type=icon)",
    },
    icon: {
      control: "select",
      options: [
        undefined,
        "search",
        "close",
        "check",
        "arrow_left",
        "arrow_right",
        "user",
        "heart_empty",
        "heart_fill",
        "pencil",
        "menu",
        "notification",
        "ai",
      ],
      description: "아이콘 전용 버튼의 아이콘 (iconOnly=true일 때 사용)",
    },
    leadingIcon: {
      control: "select",
      options: [
        undefined,
        "search",
        "close",
        "check",
        "arrow_left",
        "arrow_right",
        "user",
        "heart_empty",
        "heart_fill",
        "pencil",
        "menu",
        "notification",
        "ai",
      ],
      description: "Leading 아이콘 (Figma type=label의 leading icon)",
    },
    className: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default (Core / Medium)",
  args: {
    variant: "core",
    size: "md",
    children: "버튼",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "버튼" });
    await expect(button).toBeInTheDocument();
    await expect(button).not.toBeDisabled();
    if (args.onClick) {
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
    }
  },
};

export const Core: Story = {
  args: { variant: "core", size: "md", children: "Core" },
};

export const CoreLight: Story = {
  name: "Core Light",
  args: { variant: "core-light", size: "md", children: "Core Light" },
};

export const Mono: Story = {
  args: { variant: "mono", size: "md", children: "Mono" },
};

export const MonoLight: Story = {
  name: "Mono Light",
  args: { variant: "mono-light", size: "md", children: "Mono Light" },
};

export const Warning: Story = {
  args: { variant: "warning", size: "md", children: "Warning" },
};

export const WarningLight: Story = {
  name: "Warning Light",
  args: { variant: "warning-light", size: "md", children: "Warning Light" },
};

export const Outline: Story = {
  args: { variant: "outline", size: "md", children: "Outline" },
};

export const Small: Story = {
  args: { variant: "core", size: "sm", children: "Small" },
};

export const Medium: Story = {
  args: { variant: "core", size: "md", children: "Medium" },
};

export const Large: Story = {
  args: { variant: "core", size: "lg", children: "Large" },
};

export const WithLeadingIcon: Story = {
  name: "With Leading Icon",
  args: {
    variant: "core",
    size: "md",
    leadingIcon: "search",
    children: "검색",
  },
};

export const IconOnly: Story = {
  name: "Icon Only",
  args: {
    variant: "core",
    size: "md",
    iconOnly: true,
    icon: "search",
    "aria-label": "검색",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "검색" });
    await expect(button).toBeInTheDocument();
    await expect(button).toHaveAttribute("aria-label", "검색");
  },
};

export const Disabled: Story = {
  args: {
    variant: "core",
    size: "md",
    disabled: true,
    children: "비활성화",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "비활성화" });
    await expect(button).toBeDisabled();
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const AllVariants: Story = {
  name: "All Variants",
  render: () => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--spacing-12)",
        padding: "var(--spacing-16)",
      }}
    >
      {(
        [
          "core",
          "core-light",
          "mono",
          "mono-light",
          "warning",
          "warning-light",
          "outline",
        ] as const
      ).map((variant) => (
        <Button key={variant} variant={variant} size="md">
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  name: "All Sizes",
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-12)",
        padding: "var(--spacing-16)",
      }}
    >
      <Button variant="core" size="sm">
        Small
      </Button>
      <Button variant="core" size="md">
        Medium
      </Button>
      <Button variant="core" size="lg">
        Large
      </Button>
    </div>
  ),
};

export const IconOnlyAllVariants: Story = {
  name: "Icon Only — All Variants",
  render: () => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--spacing-12)",
        padding: "var(--spacing-16)",
      }}
    >
      {(
        [
          "core",
          "core-light",
          "mono",
          "mono-light",
          "warning",
          "warning-light",
          "outline",
        ] as const
      ).map((variant) => (
        <Button
          key={variant}
          variant={variant}
          size="md"
          iconOnly
          icon="search"
          aria-label={variant}
        />
      ))}
    </div>
  ),
};
