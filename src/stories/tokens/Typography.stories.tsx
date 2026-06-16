import type { Meta, StoryObj } from "@storybook/react";
import "../../tokens/spacing.css";

interface TypoSampleProps {
  label: string;
  sizeToken: string;
  lineHeightToken: string;
  weightToken: string;
  sizeValue: string;
  weightValue: string;
}

function TypoSample({
  label,
  sizeToken,
  lineHeightToken,
  weightToken,
  sizeValue,
  weightValue,
}: TypoSampleProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: "24px",
        padding: "16px 0",
        borderBottom: "1px solid #f3f4f6",
      }}
    >
      <div style={{ width: "200px", flexShrink: 0 }}>
        <div
          style={{
            fontSize: "11px",
            fontFamily: "monospace",
            color: "#374151",
            marginBottom: "2px",
          }}
        >
          {sizeToken}
        </div>
        <div
          style={{
            fontSize: "11px",
            fontFamily: "monospace",
            color: "#9ca3af",
            marginBottom: "2px",
          }}
        >
          {lineHeightToken}
        </div>
        <div
          style={{
            fontSize: "11px",
            fontFamily: "monospace",
            color: "#9ca3af",
          }}
        >
          {weightToken}
        </div>
      </div>
      <div style={{ width: "120px", flexShrink: 0 }}>
        <span style={{ fontSize: "11px", color: "#6b7280" }}>
          {sizeValue} / {weightValue}
        </span>
      </div>
      <p
        style={{
          margin: 0,
          fontSize: `var(${sizeToken})`,
          lineHeight: `var(${lineHeightToken})`,
          fontWeight: `var(${weightToken})`,
          color: "#111827",
          fontFamily: "var(--font-family-base, sans-serif)",
        }}
      >
        {label} — The quick brown fox
      </p>
    </div>
  );
}

interface ScaleRowProps {
  token: string;
  value: string;
}

function FontSizeRow({ token, value }: ScaleRowProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "24px",
        padding: "12px 0",
        borderBottom: "1px solid #f3f4f6",
      }}
    >
      <div style={{ width: "180px", flexShrink: 0 }}>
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
      <div style={{ width: "48px", flexShrink: 0 }}>
        <span style={{ fontSize: "12px", color: "#9ca3af" }}>{value}</span>
      </div>
      <span
        style={{
          fontSize: `var(${token})`,
          color: "#111827",
          lineHeight: 1.4,
          fontFamily: "var(--font-family-base, sans-serif)",
        }}
      >
        패스트캠퍼스 디자인 시스템
      </span>
    </div>
  );
}

function TypographyTokens() {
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
        Typography Tokens
      </h1>
      <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "40px" }}>
        타이포그래피 토큰.{" "}
        <code
          style={{
            background: "#f3f4f6",
            padding: "2px 6px",
            borderRadius: "4px",
          }}
        >
          var(--font-size-*)
        </code>
        ,{" "}
        <code
          style={{
            background: "#f3f4f6",
            padding: "2px 6px",
            borderRadius: "4px",
          }}
        >
          var(--text-*)
        </code>{" "}
        형태로 사용할 것.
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
          Semantic — Composite Styles
        </h2>
        <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "20px" }}>
          display · title · body · caption 각 레벨의 bold / regular 조합
        </p>

        {[
          {
            label: "Display LG Bold",
            sizeToken: "--text-display-lg-size",
            lineHeightToken: "--text-display-lg-line-height",
            weightToken: "--text-display-lg-weight-bold",
            sizeValue: "32px",
            weightValue: "700",
          },
          {
            label: "Display LG Regular",
            sizeToken: "--text-display-lg-size",
            lineHeightToken: "--text-display-lg-line-height",
            weightToken: "--text-display-lg-weight-regular",
            sizeValue: "32px",
            weightValue: "400",
          },
          {
            label: "Display SM Bold",
            sizeToken: "--text-display-sm-size",
            lineHeightToken: "--text-display-sm-line-height",
            weightToken: "--text-display-sm-weight-bold",
            sizeValue: "24px",
            weightValue: "700",
          },
          {
            label: "Display SM Regular",
            sizeToken: "--text-display-sm-size",
            lineHeightToken: "--text-display-sm-line-height",
            weightToken: "--text-display-sm-weight-regular",
            sizeValue: "24px",
            weightValue: "400",
          },
          {
            label: "Title LG Bold",
            sizeToken: "--text-title-lg-size",
            lineHeightToken: "--text-title-lg-line-height",
            weightToken: "--text-title-lg-weight-bold",
            sizeValue: "20px",
            weightValue: "700",
          },
          {
            label: "Title LG Regular",
            sizeToken: "--text-title-lg-size",
            lineHeightToken: "--text-title-lg-line-height",
            weightToken: "--text-title-lg-weight-regular",
            sizeValue: "20px",
            weightValue: "400",
          },
          {
            label: "Title SM Bold",
            sizeToken: "--text-title-sm-size",
            lineHeightToken: "--text-title-sm-line-height",
            weightToken: "--text-title-sm-weight-bold",
            sizeValue: "18px",
            weightValue: "700",
          },
          {
            label: "Title SM Regular",
            sizeToken: "--text-title-sm-size",
            lineHeightToken: "--text-title-sm-line-height",
            weightToken: "--text-title-sm-weight-regular",
            sizeValue: "18px",
            weightValue: "400",
          },
          {
            label: "Body LG Bold",
            sizeToken: "--text-body-lg-size",
            lineHeightToken: "--text-body-lg-line-height",
            weightToken: "--text-body-lg-weight-bold",
            sizeValue: "16px",
            weightValue: "700",
          },
          {
            label: "Body LG Regular",
            sizeToken: "--text-body-lg-size",
            lineHeightToken: "--text-body-lg-line-height",
            weightToken: "--text-body-lg-weight-regular",
            sizeValue: "16px",
            weightValue: "400",
          },
          {
            label: "Body SM Bold",
            sizeToken: "--text-body-sm-size",
            lineHeightToken: "--text-body-sm-line-height",
            weightToken: "--text-body-sm-weight-bold",
            sizeValue: "14px",
            weightValue: "700",
          },
          {
            label: "Body SM Regular",
            sizeToken: "--text-body-sm-size",
            lineHeightToken: "--text-body-sm-line-height",
            weightToken: "--text-body-sm-weight-regular",
            sizeValue: "14px",
            weightValue: "400",
          },
          {
            label: "Caption LG Bold",
            sizeToken: "--text-caption-lg-size",
            lineHeightToken: "--text-caption-lg-line-height",
            weightToken: "--text-caption-lg-weight-bold",
            sizeValue: "13px",
            weightValue: "700",
          },
          {
            label: "Caption LG Medium",
            sizeToken: "--text-caption-lg-size",
            lineHeightToken: "--text-caption-lg-line-height",
            weightToken: "--text-caption-lg-weight-medium",
            sizeValue: "13px",
            weightValue: "500",
          },
          {
            label: "Caption LG Regular",
            sizeToken: "--text-caption-lg-size",
            lineHeightToken: "--text-caption-lg-line-height",
            weightToken: "--text-caption-lg-weight-regular",
            sizeValue: "13px",
            weightValue: "400",
          },
          {
            label: "Caption SM Bold",
            sizeToken: "--text-caption-sm-size",
            lineHeightToken: "--text-caption-sm-line-height",
            weightToken: "--text-caption-sm-weight-bold",
            sizeValue: "12px",
            weightValue: "700",
          },
          {
            label: "Caption SM Medium",
            sizeToken: "--text-caption-sm-size",
            lineHeightToken: "--text-caption-sm-line-height",
            weightToken: "--text-caption-sm-weight-medium",
            sizeValue: "12px",
            weightValue: "500",
          },
          {
            label: "Caption SM Regular",
            sizeToken: "--text-caption-sm-size",
            lineHeightToken: "--text-caption-sm-line-height",
            weightToken: "--text-caption-sm-weight-regular",
            sizeValue: "12px",
            weightValue: "400",
          },
        ].map((item) => (
          <TypoSample key={`${item.sizeToken}-${item.weightToken}`} {...item} />
        ))}
      </section>

      <section style={{ marginBottom: "48px" }}>
        <h2
          style={{
            fontSize: "16px",
            fontWeight: 600,
            color: "#111827",
            marginBottom: "16px",
          }}
        >
          Primitives — Font Size
        </h2>
        {[
          { token: "--font-size-12", value: "12px" },
          { token: "--font-size-13", value: "13px" },
          { token: "--font-size-14", value: "14px" },
          { token: "--font-size-16", value: "16px" },
          { token: "--font-size-18", value: "18px" },
          { token: "--font-size-20", value: "20px" },
          { token: "--font-size-24", value: "24px" },
          { token: "--font-size-32", value: "32px" },
        ].map(({ token, value }) => (
          <FontSizeRow key={token} token={token} value={value} />
        ))}
      </section>

      <section>
        <h2
          style={{
            fontSize: "16px",
            fontWeight: 600,
            color: "#111827",
            marginBottom: "16px",
          }}
        >
          Primitives — Font Weight
        </h2>
        <div style={{ display: "flex", gap: "32px" }}>
          {[
            { token: "--font-weight-regular", value: "400", label: "Regular" },
            { token: "--font-weight-medium", value: "500", label: "Medium" },
            { token: "--font-weight-bold", value: "700", label: "Bold" },
          ].map(({ token, value, label }) => (
            <div
              key={token}
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: `var(${token})`,
                  color: "#111827",
                  fontFamily: "var(--font-family-base, sans-serif)",
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontFamily: "monospace",
                  color: "#374151",
                }}
              >
                {token}
              </span>
              <span style={{ fontSize: "11px", color: "#9ca3af" }}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: "Tokens/Typography",
  component: TypographyTokens,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof TypographyTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {};

export const CompositeStyles: Story = {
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
        Semantic Composite Styles
      </h2>
      {(
        [
          {
            label: "Display LG Bold",
            size: "--text-display-lg-size",
            lh: "--text-display-lg-line-height",
            w: "--text-display-lg-weight-bold",
            sv: "32px",
            wv: "700",
          },
          {
            label: "Title LG Bold",
            size: "--text-title-lg-size",
            lh: "--text-title-lg-line-height",
            w: "--text-title-lg-weight-bold",
            sv: "20px",
            wv: "700",
          },
          {
            label: "Body LG Regular",
            size: "--text-body-lg-size",
            lh: "--text-body-lg-line-height",
            w: "--text-body-lg-weight-regular",
            sv: "16px",
            wv: "400",
          },
          {
            label: "Caption SM Regular",
            size: "--text-caption-sm-size",
            lh: "--text-caption-sm-line-height",
            w: "--text-caption-sm-weight-regular",
            sv: "12px",
            wv: "400",
          },
        ] as const
      ).map(({ label, size, lh, w, sv, wv }) => (
        <TypoSample
          key={label}
          label={label}
          sizeToken={size}
          lineHeightToken={lh}
          weightToken={w}
          sizeValue={sv}
          weightValue={wv}
        />
      ))}
    </div>
  ),
};

export const FontSizes: Story = {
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
        Font Size Scale
      </h2>
      {[
        { token: "--font-size-12", value: "12px" },
        { token: "--font-size-13", value: "13px" },
        { token: "--font-size-14", value: "14px" },
        { token: "--font-size-16", value: "16px" },
        { token: "--font-size-18", value: "18px" },
        { token: "--font-size-20", value: "20px" },
        { token: "--font-size-24", value: "24px" },
        { token: "--font-size-32", value: "32px" },
      ].map(({ token, value }) => (
        <FontSizeRow key={token} token={token} value={value} />
      ))}
    </div>
  ),
};
