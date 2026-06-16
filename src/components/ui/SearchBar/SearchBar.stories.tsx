import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { SearchBar } from "./SearchBar";

const meta = {
  title: "UI/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/TyHIRM96agsiPYsydx8bUb/-%ED%8C%A8%EC%8A%A4%ED%8A%B8%EC%BA%A0%ED%8D%BC%EC%8A%A4--%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=137:1359",
    },
    layout: "padded",
  },
  argTypes: {
    placeholder: {
      control: "text",
      description: "입력 필드 placeholder",
    },
    value: {
      control: "text",
      description: "입력값 (controlled)",
    },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default",
  args: {
    placeholder: "제목, 내용, 작성자",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await expect(input).toBeInTheDocument();
    await expect(input).toHaveAttribute("placeholder", "제목, 내용, 작성자");
  },
};

export const WithValue: Story = {
  name: "입력값 있음",
  args: {
    value: "React",
    placeholder: "제목, 내용, 작성자",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await expect(input).toHaveValue("React");
  },
};

export const Typing: Story = {
  name: "텍스트 입력",
  args: {
    placeholder: "제목, 내용, 작성자",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.click(input);
    await userEvent.type(input, "검색어");
    await expect(input).toHaveValue("검색어");
  },
};
