import type { CSSProperties } from "react";
import { Icon } from "../Icon";

export interface SortTabItemProps {
  /** 탭 상태 */
  state: "default" | "select";
  /** 탭 텍스트 */
  text: string;
  onClick?: () => void;
  className?: string;
}

const BASE_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  cursor: "pointer",
  background: "none",
  border: "none",
  padding: 0,
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-body-sm-size)",
  lineHeight: "var(--text-body-sm-line-height)",
};

const STATE_STYLES: Record<"default" | "select", CSSProperties> = {
  default: {
    gap: 0,
    color: "var(--color-text-secondary)",
    fontWeight:
      "var(--text-body-sm-weight-regular)" as CSSProperties["fontWeight"],
  },
  select: {
    gap: "var(--spacing-4)",
    color: "var(--color-text-primary)",
    fontWeight:
      "var(--text-body-sm-weight-bold)" as CSSProperties["fontWeight"],
  },
};

export function SortTabItem({
  state,
  text,
  onClick,
  className,
}: SortTabItemProps) {
  const style: CSSProperties = { ...BASE_STYLE, ...STATE_STYLES[state] };

  return (
    <button
      type="button"
      style={style}
      onClick={onClick}
      className={className}
      aria-pressed={state === "select"}
    >
      {state === "select" && (
        <Icon name="check" size={16} color="var(--color-text-primary)" />
      )}
      <span>{text}</span>
    </button>
  );
}
