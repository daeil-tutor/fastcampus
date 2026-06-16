import type { Meta, StoryObj } from "@storybook/react";
import "../../tokens/colors.css";

interface SwatchProps {
  token: string;
  label: string;
}

function Swatch({ token, label }: SwatchProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        width: "96px",
      }}
    >
      <div
        style={{
          width: "96px",
          height: "64px",
          borderRadius: "6px",
          background: `var(${token})`,
          border: "1px solid rgba(0,0,0,0.08)",
        }}
      />
      <span
        style={{
          fontSize: "11px",
          fontFamily: "monospace",
          color: "#374151",
          wordBreak: "break-all",
        }}
      >
        {token}
      </span>
      <span style={{ fontSize: "11px", color: "#6b7280" }}>{label}</span>
    </div>
  );
}

interface GroupProps {
  title: string;
  tokens: { token: string; label: string }[];
}

function SwatchGroup({ title, tokens }: GroupProps) {
  return (
    <div style={{ marginBottom: "40px" }}>
      <h3
        style={{
          fontSize: "13px",
          fontWeight: 600,
          color: "#111827",
          marginBottom: "16px",
          marginTop: 0,
        }}
      >
        {title}
      </h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        {tokens.map(({ token, label }) => (
          <Swatch key={token} token={token} label={label} />
        ))}
      </div>
    </div>
  );
}

function ColorTokens() {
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
        Color Tokens
      </h1>
      <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "40px" }}>
        디자인 시스템 색상 토큰. 반드시{" "}
        <code
          style={{
            background: "#f3f4f6",
            padding: "2px 6px",
            borderRadius: "4px",
          }}
        >
          var(--color-*)
        </code>{" "}
        형태로 사용할 것.
      </p>

      <SwatchGroup
        title="Primitives — Gray"
        tokens={[
          { token: "--color-gray-100", label: "#ffffff" },
          { token: "--color-gray-300", label: "#f5f7fa" },
          { token: "--color-gray-305", label: "#f1f5f9" },
          { token: "--color-gray-340", label: "#e2e8f0" },
          { token: "--color-gray-360", label: "#e5e7eb" },
          { token: "--color-gray-400", label: "#d1d5db" },
          { token: "--color-gray-490", label: "#94a3b8" },
          { token: "--color-gray-500", label: "#9ca3af" },
          { token: "--color-gray-540", label: "#7c8484" },
          { token: "--color-gray-600", label: "#6b7280" },
          { token: "--color-gray-610", label: "#64748b" },
          { token: "--color-gray-700", label: "#4b5563" },
          { token: "--color-gray-800", label: "#374151" },
          { token: "--color-gray-850", label: "#2c3030" },
          { token: "--color-gray-900", label: "#262626" },
          { token: "--color-gray-1000", label: "#161c1c" },
          { token: "--color-gray-1050", label: "#0f172a" },
        ]}
      />

      <SwatchGroup
        title="Primitives — Blue"
        tokens={[
          { token: "--color-blue-20", label: "#f7faff" },
          { token: "--color-blue-50", label: "#eff6ff" },
          { token: "--color-blue-100", label: "#f1f8fe" },
          { token: "--color-blue-120", label: "#dbeafe" },
          { token: "--color-blue-200", label: "#b8dcfc" },
          { token: "--color-blue-280", label: "#93c5fd" },
          { token: "--color-blue-300", label: "#91caff" },
          { token: "--color-blue-400", label: "#69b1ff" },
          { token: "--color-blue-440", label: "#63a3fb" },
          { token: "--color-blue-500", label: "#4096ff" },
          { token: "--color-blue-540", label: "#3b82f6" },
          { token: "--color-blue-600", label: "#1289f6" },
          { token: "--color-blue-680", label: "#1d4ed8" },
          { token: "--color-blue-700", label: "#0958d9" },
          { token: "--color-blue-800", label: "#003eb3" },
          { token: "--color-blue-900", label: "#002c8c" },
          { token: "--color-blue-1000", label: "#001d66" },
        ]}
      />

      <SwatchGroup
        title="Primitives — Red"
        tokens={[
          { token: "--color-red-100", label: "#fffbfc" },
          { token: "--color-red-200", label: "#fff2f5" },
          { token: "--color-red-300", label: "#ffccc7" },
          { token: "--color-red-400", label: "#ffa39e" },
          { token: "--color-red-500", label: "#ff4d4f" },
          { token: "--color-red-600", label: "#fc2a55" },
          { token: "--color-red-700", label: "#cf1322" },
          { token: "--color-red-800", label: "#a8071a" },
          { token: "--color-red-900", label: "#820014" },
          { token: "--color-red-1000", label: "#5c0011" },
        ]}
      />

      <SwatchGroup
        title="Semantic — Text"
        tokens={[
          { token: "--color-text-primary", label: "primary" },
          { token: "--color-text-secondary", label: "secondary" },
          { token: "--color-text-tertiary", label: "tertiary" },
          { token: "--color-text-disabled", label: "disabled" },
          { token: "--color-text-onbrand", label: "onbrand" },
          { token: "--color-text-danger", label: "danger" },
        ]}
      />

      <SwatchGroup
        title="Semantic — Background"
        tokens={[
          { token: "--color-background-default", label: "default" },
          { token: "--color-background-subtle", label: "subtle" },
          { token: "--color-background-muted", label: "muted" },
          { token: "--color-background-brand", label: "brand" },
          { token: "--color-background-brandsubtle", label: "brand subtle" },
          { token: "--color-background-danger", label: "danger" },
          { token: "--color-background-dangersubtle", label: "danger subtle" },
        ]}
      />

      <SwatchGroup
        title="Semantic — Border"
        tokens={[
          { token: "--color-border-default", label: "default" },
          { token: "--color-border-strong", label: "strong" },
          { token: "--color-border-brand", label: "brand" },
          { token: "--color-border-danger", label: "danger" },
        ]}
      />

      <SwatchGroup
        title="Semantic — Interactive"
        tokens={[
          { token: "--color-interactive-primary", label: "primary" },
          { token: "--color-interactive-primaryhover", label: "primary hover" },
          { token: "--color-interactive-destructive", label: "destructive" },
          {
            token: "--color-interactive-destructivehover",
            label: "destructive hover",
          },
        ]}
      />

      <SwatchGroup
        title="Semantic — Content"
        tokens={[
          { token: "--color-content-strong", label: "strong" },
          { token: "--color-content-default", label: "default" },
          { token: "--color-content-muted", label: "muted" },
        ]}
      />

      <SwatchGroup
        title="Border Radius"
        tokens={[
          { token: "--radius-none", label: "0px" },
          { token: "--radius-xs", label: "2px" },
          { token: "--radius-sm", label: "4px" },
          { token: "--radius-md", label: "8px" },
          { token: "--radius-lg", label: "12px" },
          { token: "--radius-xl", label: "16px" },
          { token: "--radius-2xl", label: "24px" },
          { token: "--radius-3xl", label: "32px" },
          { token: "--radius-circle", label: "9999px" },
        ]}
      />
    </div>
  );
}

const meta = {
  title: "Tokens/Colors",
  component: ColorTokens,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof ColorTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {};

export const Primitives: Story = {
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
        Primitive Colors
      </h2>
      <SwatchGroup
        title="Gray"
        tokens={[
          { token: "--color-gray-100", label: "#ffffff" },
          { token: "--color-gray-400", label: "#d1d5db" },
          { token: "--color-gray-600", label: "#6b7280" },
          { token: "--color-gray-800", label: "#374151" },
          { token: "--color-gray-1000", label: "#161c1c" },
        ]}
      />
      <SwatchGroup
        title="Blue"
        tokens={[
          { token: "--color-blue-100", label: "#f1f8fe" },
          { token: "--color-blue-300", label: "#91caff" },
          { token: "--color-blue-500", label: "#4096ff" },
          { token: "--color-blue-700", label: "#0958d9" },
          { token: "--color-blue-1000", label: "#001d66" },
        ]}
      />
      <SwatchGroup
        title="Red"
        tokens={[
          { token: "--color-red-200", label: "#fff2f5" },
          { token: "--color-red-400", label: "#ffa39e" },
          { token: "--color-red-600", label: "#fc2a55" },
          { token: "--color-red-800", label: "#a8071a" },
        ]}
      />
    </div>
  ),
};

export const Semantic: Story = {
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
        Semantic Colors
      </h2>
      <SwatchGroup
        title="Text"
        tokens={[
          { token: "--color-text-primary", label: "primary" },
          { token: "--color-text-secondary", label: "secondary" },
          { token: "--color-text-tertiary", label: "tertiary" },
          { token: "--color-text-disabled", label: "disabled" },
          { token: "--color-text-danger", label: "danger" },
        ]}
      />
      <SwatchGroup
        title="Background"
        tokens={[
          { token: "--color-background-default", label: "default" },
          { token: "--color-background-subtle", label: "subtle" },
          { token: "--color-background-brand", label: "brand" },
          { token: "--color-background-danger", label: "danger" },
        ]}
      />
    </div>
  ),
};
