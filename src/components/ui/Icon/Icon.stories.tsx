import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Icon } from "./Icon";
import type { IconName } from "./Icon";

const meta = {
  title: "UI/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=781-5290",
    },
  },
  argTypes: {
    name: {
      control: "select",
      options: [
        "iconview",
        "arrow_left",
        "arrow_right",
        "user",
        "ai",
        "dog",
        "eye-on",
        "eye-off",
        "design",
        "menu",
        "notification",
        "close",
        "search",
        "message",
        "heart_empty",
        "heart_fill",
        "check",
        "pencil",
        "google",
      ] satisfies IconName[],
    },
    size: { control: { type: "number", min: 8, max: 64, step: 4 } },
    color: { control: "color" },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "search",
    size: 16,
    "aria-label": "검색 아이콘",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByRole("img", { name: "검색 아이콘" });
    await expect(svg).toBeInTheDocument();
  },
};

export const Iconview: Story = {
  args: { name: "iconview", size: 16 },
};

export const ArrowLeft: Story = {
  args: { name: "arrow_left", size: 16 },
};

export const ArrowRight: Story = {
  args: { name: "arrow_right", size: 16 },
};

export const User: Story = {
  args: { name: "user", size: 16 },
};

export const Ai: Story = {
  args: { name: "ai", size: 16 },
};

export const Dog: Story = {
  args: { name: "dog", size: 16 },
};

export const EyeOn: Story = {
  args: { name: "eye-on", size: 16 },
};

export const EyeOff: Story = {
  args: { name: "eye-off", size: 16 },
};

export const Design: Story = {
  args: { name: "design", size: 16 },
};

export const Menu: Story = {
  args: { name: "menu", size: 16 },
};

export const Notification: Story = {
  args: { name: "notification", size: 16 },
};

export const Close: Story = {
  args: { name: "close", size: 16 },
};

export const Search: Story = {
  args: { name: "search", size: 16 },
};

export const Message: Story = {
  args: { name: "message", size: 16 },
};

export const HeartEmpty: Story = {
  args: { name: "heart_empty", size: 16 },
};

export const HeartFill: Story = {
  args: { name: "heart_fill", size: 16 },
};

export const Check: Story = {
  args: { name: "check", size: 16 },
};

export const Pencil: Story = {
  args: { name: "pencil", size: 16 },
};

export const Google: Story = {
  args: { name: "google", size: 16 },
};

/** 모든 아이콘을 한눈에 */
export const AllIcons: Story = {
  args: { name: "search" },
  render: () => {
    const names: IconName[] = [
      "iconview",
      "arrow_left",
      "arrow_right",
      "user",
      "ai",
      "dog",
      "eye-on",
      "eye-off",
      "design",
      "menu",
      "notification",
      "close",
      "search",
      "message",
      "heart_empty",
      "heart_fill",
      "check",
      "pencil",
      "google",
    ];
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--spacing-16)",
          padding: "var(--spacing-24)",
        }}
      >
        {names.map((name) => (
          <div
            key={name}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "var(--spacing-8)",
            }}
          >
            <Icon name={name} size={24} />
            <span
              style={{
                fontSize: "var(--font-size-12)",
                color: "var(--color-text-secondary)",
              }}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

/** 크기 변형 */
export const Sizes: Story = {
  args: { name: "search" },
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-16)",
        padding: "var(--spacing-24)",
      }}
    >
      {[12, 16, 24, 32, 48].map((size) => (
        <div
          key={size}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-8)",
          }}
        >
          <Icon name="search" size={size} />
          <span
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--color-text-secondary)",
            }}
          >
            {size}px
          </span>
        </div>
      ))}
    </div>
  ),
};

/** 색상 변형 */
export const Colors: Story = {
  args: { name: "heart_fill" },
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-16)",
        padding: "var(--spacing-24)",
      }}
    >
      {(
        [
          ["기본", "var(--color-content-default)"],
          ["브랜드", "var(--color-interactive-primary)"],
          ["위험", "var(--color-interactive-destructive)"],
          ["비활성", "var(--color-text-disabled)"],
        ] as [string, string][]
      ).map(([label, color]) => (
        <div
          key={label}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-8)",
          }}
        >
          <Icon name="heart_fill" size={24} color={color} />
          <span
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--color-text-secondary)",
            }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  ),
};
