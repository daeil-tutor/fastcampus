import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { ContentInputContainer } from "./ContentInputContainer";

const meta = {
  title: "UI/ContentInputContainer",
  component: ContentInputContainer,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/?node-id=764-2351",
    },
    layout: "padded",
  },
  argTypes: {
    state: {
      control: "radio",
      options: ["empty", "filled"],
      description: "시각 variant",
    },
    placeholder: { control: "text" },
    imageType: {
      control: "select",
      options: [undefined, 1, 2, 3, 4, 5, 6],
      description: "PostImage type (state=filled일 때 사용)",
    },
    disabled: { control: "boolean" },
    className: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "840px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContentInputContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    state: "empty",
    placeholder: "게시글 내용을 입력해주세요.",
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByPlaceholderText("게시글 내용을 입력해주세요.");
    await expect(textarea).toBeInTheDocument();
    await userEvent.type(textarea, "테스트");
    if (args.onChange) {
      await expect(args.onChange).toHaveBeenCalled();
    }
  },
};

export const Filled: Story = {
  args: {
    state: "filled",
    imageType: 1,
    imageAlt: "게시글 이미지",
    value:
      "안녕하세요. 운영자입니다.\n건전한 커뮤니티를 위해 바른말 고운말을 사용해주세요.",
  },
};

export const FilledWithDifferentImage: Story = {
  name: "Filled — image type 2",
  args: {
    state: "filled",
    imageType: 2,
    imageAlt: "게시글 이미지",
    value: "이미지 type 2를 사용한 예시입니다.",
  },
};

export const Disabled: Story = {
  args: {
    state: "empty",
    disabled: true,
    placeholder: "게시글 내용을 입력해주세요.",
  },
};

export const Controlled: Story = {
  name: "Controlled (live)",
  render: (args) => {
    const Live = () => {
      const [v, setV] = useState("");
      return <ContentInputContainer {...args} value={v} onChange={setV} />;
    };
    return <Live />;
  },
  args: { state: "empty" },
};
