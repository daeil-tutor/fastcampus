import type { Meta, StoryObj } from "@storybook/react";
import "../../tokens/spacing.css";

interface SpacingRowProps {
  token: string;
  value: string;
}

function SpacingRow({ token, value }: SpacingRowProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "8px 0",
        borderBottom: "1px solid #f3f4f6",
      }}
    >
      <div style={{ width: "140px", flexShrink: 0 }}>
        <span
          style={{
            fontSize: "12px",
            fontFamily: "monospace",
            color: "#374151",
          }}
        >
          {token}
        </span>
      </div>
      <div style={{ width: "48px", flexShrink: 0, textAlign: "right" }}>
        <span style={{ fontSize: "12px", color: "#9ca3af" }}>{value}</span>
      </div>
      <div
        style={{
          height: "16px",
          width: `var(${token})`,
          minWidth: "2px",
          background: "#3b82f6",
          borderRadius: "2px",
          flexShrink: 0,
        }}
      />
    </div>
  );
}

interface RadiusCardProps {
  token: string;
  value: string;
}

function RadiusCard({ token, value }: RadiusCardProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "64px",
          height: "64px",
          background: "#3b82f6",
          borderRadius: `var(${token})`,
        }}
      />
      <span
        style={{
          fontSize: "11px",
          fontFamily: "monospace",
          color: "#374151",
          textAlign: "center",
        }}
      >
        {token}
      </span>
      <span style={{ fontSize: "11px", color: "#9ca3af" }}>{value}</span>
    </div>
  );
}

function SpacingTokens() {
  return (
    <div style={{ padding: "32px", fontFamily: "sans-serif" }}>
      <h1
        style={{
          fontSize: "24px",
          fontWeight: 700,
          marginBottom: "8px",
          color: "#111827",
        }}
      >
        Spacing Tokens
      </h1>
      <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "40px" }}>
        스페이싱 토큰. 반드시{" "}
        <code
          style={{
            background: "#f3f4f6",
            padding: "2px 6px",
            borderRadius: "4px",
          }}
        >
          var(--spacing-*)
        </code>{" "}
        형태로 사용할 것. 하드코딩된 px 값 사용 금지.
      </p>

      <section style={{ marginBottom: "48px" }}>
        <h2
          style={{
            fontSize: "16px",
            fontWeight: 600,
            color: "#111827",
            marginBottom: "16px",
          }}
        >
          Spacing Scale
        </h2>
        <div style={{ maxWidth: "640px" }}>
          {[
            { token: "--spacing-0", value: "0px" },
            { token: "--spacing-2", value: "2px" },
            { token: "--spacing-4", value: "4px" },
            { token: "--spacing-8", value: "8px" },
            { token: "--spacing-12", value: "12px" },
            { token: "--spacing-16", value: "16px" },
            { token: "--spacing-24", value: "24px" },
            { token: "--spacing-32", value: "32px" },
            { token: "--spacing-40", value: "40px" },
            { token: "--spacing-48", value: "48px" },
            { token: "--spacing-64", value: "64px" },
          ].map(({ token, value }) => (
            <SpacingRow key={token} token={token} value={value} />
          ))}
        </div>
      </section>

      <section>
        <h2
          style={{
            fontSize: "16px",
            fontWeight: 600,
            color: "#111827",
            marginBottom: "24px",
          }}
        >
          Border Radius
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
          {[
            { token: "--radius-none", value: "0px" },
            { token: "--radius-xs", value: "2px" },
            { token: "--radius-sm", value: "4px" },
            { token: "--radius-md", value: "8px" },
            { token: "--radius-lg", value: "12px" },
            { token: "--radius-xl", value: "16px" },
            { token: "--radius-2xl", value: "24px" },
            { token: "--radius-3xl", value: "32px" },
            { token: "--radius-circle", value: "9999px" },
          ].map(({ token, value }) => (
            <RadiusCard key={token} token={token} value={value} />
          ))}
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: "Tokens/Spacing",
  component: SpacingTokens,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof SpacingTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {};

export const Scale: Story = {
  render: () => (
    <div style={{ padding: "32px", fontFamily: "sans-serif" }}>
      <h2
        style={{
          fontSize: "18px",
          fontWeight: 600,
          marginBottom: "24px",
          color: "#111827",
        }}
      >
        Spacing Scale
      </h2>
      <div style={{ maxWidth: "560px" }}>
        {[
          { token: "--spacing-0", value: "0px" },
          { token: "--spacing-2", value: "2px" },
          { token: "--spacing-4", value: "4px" },
          { token: "--spacing-8", value: "8px" },
          { token: "--spacing-12", value: "12px" },
          { token: "--spacing-16", value: "16px" },
          { token: "--spacing-24", value: "24px" },
          { token: "--spacing-32", value: "32px" },
          { token: "--spacing-40", value: "40px" },
          { token: "--spacing-48", value: "48px" },
          { token: "--spacing-64", value: "64px" },
        ].map(({ token, value }) => (
          <SpacingRow key={token} token={token} value={value} />
        ))}
      </div>
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div style={{ padding: "32px", fontFamily: "sans-serif" }}>
      <h2
        style={{
          fontSize: "18px",
          fontWeight: 600,
          marginBottom: "24px",
          color: "#111827",
        }}
      >
        Border Radius
      </h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
        {[
          { token: "--radius-none", value: "0px" },
          { token: "--radius-xs", value: "2px" },
          { token: "--radius-sm", value: "4px" },
          { token: "--radius-md", value: "8px" },
          { token: "--radius-lg", value: "12px" },
          { token: "--radius-xl", value: "16px" },
          { token: "--radius-2xl", value: "24px" },
          { token: "--radius-3xl", value: "32px" },
          { token: "--radius-circle", value: "9999px" },
        ].map(({ token, value }) => (
          <RadiusCard key={token} token={token} value={value} />
        ))}
      </div>
    </div>
  ),
};
