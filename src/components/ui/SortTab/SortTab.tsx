import type { CSSProperties } from "react";
import { Divider } from "../Divider";
import { SortTabItem } from "../SortTabItem";

export interface SortTabItem {
  label: string;
}

export interface SortTabProps {
  /** 탭 아이템 목록 */
  items: SortTabItem[];
  /** 선택된 탭 인덱스 */
  activeIndex: number;
  onItemClick?: (index: number) => void;
  className?: string;
}

const CONTAINER_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--spacing-12)",
};

const DIVIDER_WRAPPER_STYLE: CSSProperties = {
  height: "var(--spacing-12)",
  display: "flex",
};

export function SortTab({
  items,
  activeIndex,
  onItemClick,
  className,
}: SortTabProps) {
  return (
    <div style={CONTAINER_STYLE} className={className} role="tablist">
      {items.map((item, index) => (
        <span
          key={item.label}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--spacing-12)",
          }}
        >
          {index > 0 && (
            <span style={DIVIDER_WRAPPER_STYLE}>
              <Divider orientation="vertical" />
            </span>
          )}
          <SortTabItem
            state={index === activeIndex ? "select" : "default"}
            text={item.label}
            onClick={() => onItemClick?.(index)}
          />
        </span>
      ))}
    </div>
  );
}
