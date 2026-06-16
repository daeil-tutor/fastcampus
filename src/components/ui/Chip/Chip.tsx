import type { CSSProperties } from "react";
import { Icon } from "../Icon";

export type ChipType = "category" | "notice";

export interface ChipProps {
  type: ChipType;
  label: string;
  className?: string;
}

const CHIP_STYLES: Record<ChipType, CSSProperties> = {
  category: {
    backgroundColor: "var(--color-background-muted)",
    color: "var(--color-content-strong)",
  },
  notice: {
    backgroundColor: "var(--color-background-danger)",
    color: "var(--color-text-danger)",
  },
};

const BASE_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--spacing-4)",
  padding: "4px 8px",
  borderRadius: "var(--radius-sm)",
  fontSize: "var(--font-size-14)",
  fontWeight: "var(--font-weight-bold)",
  lineHeight: "var(--line-height-21)",
  fontFamily: "var(--font-family-base)",
  flexShrink: 0,
};

const CHIP_ICON: Record<ChipType, "design" | "notification"> = {
  category: "design",
  notice: "notification",
};

export function Chip({ type, label, className }: ChipProps) {
  return (
    <span className={className} style={{ ...BASE_STYLE, ...CHIP_STYLES[type] }}>
      <Icon name={CHIP_ICON[type]} size={14} color="currentColor" />
      {label}
    </span>
  );
}
