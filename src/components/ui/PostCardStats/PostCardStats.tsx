import type { CSSProperties } from "react";
import { Icon } from "../Icon";

export interface PostCardStatsProps {
  viewcount?: string;
  likecount?: string;
  className?: string;
}

const CONTAINER_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--spacing-24)",
};

const STAT_ITEM_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--spacing-4)",
};

const COUNT_TEXT_STYLE: CSSProperties = {
  color: "var(--color-text-tertiary)",
  fontSize: "var(--font-size-13)",
  fontWeight: "var(--font-weight-medium)",
  lineHeight: "var(--line-height-20)",
  fontFamily: "var(--font-family-base)",
};

export function PostCardStats({
  viewcount = "0",
  likecount = "0",
  className,
}: PostCardStatsProps) {
  return (
    <div className={className} style={CONTAINER_STYLE}>
      <div style={STAT_ITEM_STYLE}>
        <Icon name="eye-on" size={16} color="var(--color-text-tertiary)" />
        <span style={COUNT_TEXT_STYLE}>{viewcount}</span>
      </div>
      <div style={STAT_ITEM_STYLE}>
        <Icon name="heart_empty" size={16} color="var(--color-text-tertiary)" />
        <span style={COUNT_TEXT_STYLE}>{likecount}</span>
      </div>
    </div>
  );
}
