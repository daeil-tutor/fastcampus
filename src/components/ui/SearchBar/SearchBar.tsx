import type { CSSProperties, ChangeEvent } from "react";
import { Icon } from "../Icon";

export interface SearchBarProps {
  /** 입력 필드 placeholder */
  placeholder?: string;
  /** 입력값 (controlled) */
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

const CONTAINER_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--spacing-8)",
  width: "240px",
  height: "36px",
  paddingLeft: "var(--spacing-16)",
  paddingRight: "var(--spacing-16)",
  border: "1px solid var(--color-text-disabled)",
  borderRadius: "var(--radius-circle)",
  boxSizing: "border-box",
};

const INPUT_STYLE: CSSProperties = {
  flex: 1,
  border: "none",
  outline: "none",
  background: "transparent",
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-body-lg-size)",
  lineHeight: "var(--text-body-lg-line-height)",
  fontWeight: "var(--font-weight-regular)" as CSSProperties["fontWeight"],
  color: "var(--color-text-secondary)",
  minWidth: 0,
};

export function SearchBar({
  placeholder = "제목, 내용, 작성자",
  value,
  onChange,
  className,
}: SearchBarProps) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onChange?.(e.target.value);
  }

  return (
    <div style={CONTAINER_STYLE} className={className}>
      <Icon name="search" size={16} color="var(--color-text-secondary)" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        style={INPUT_STYLE}
        aria-label={placeholder}
      />
    </div>
  );
}
