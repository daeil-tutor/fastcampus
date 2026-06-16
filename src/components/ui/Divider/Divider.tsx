export interface DividerProps {
  /** 구분선 방향. 기본값: 'horizontal' */
  orientation?: "horizontal" | "vertical";
  /** 구분선 중앙에 표시할 텍스트 */
  label?: string;
  className?: string;
}

export function Divider({
  orientation = "horizontal",
  label,
  className,
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={className}
        style={{
          display: "inline-block",
          width: "1px",
          alignSelf: "stretch",
          backgroundColor: "var(--color-border-default)",
          flexShrink: 0,
        }}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={className}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--spacing-8)",
          paddingTop: "var(--spacing-12)",
          paddingBottom: "var(--spacing-12)",
          width: "100%",
        }}
      >
        <span
          style={{
            flex: 1,
            height: "1px",
            backgroundColor: "var(--color-border-default)",
          }}
        />
        <span
          style={{
            fontSize: "var(--font-size-12)",
            lineHeight: "var(--line-height-18)",
            fontWeight: "var(--font-weight-regular)",
            color: "var(--color-text-secondary)",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {label}
        </span>
        <span
          style={{
            flex: 1,
            height: "1px",
            backgroundColor: "var(--color-border-default)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={className}
      style={{
        paddingTop: "var(--spacing-12)",
        paddingBottom: "var(--spacing-12)",
        width: "100%",
      }}
    >
      <div
        style={{
          height: "1px",
          width: "100%",
          backgroundColor: "var(--color-border-default)",
        }}
      />
    </div>
  );
}
