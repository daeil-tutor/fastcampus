import { type CSSProperties } from "react";
import { Button } from "../Button";

// CategoryItem

interface CategoryItemProps {
  label: string;
  state: "default" | "selected";
  onClick?: () => void;
}

const CATEGORY_BASE_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  overflow: "clip",
  paddingTop: "6px",
  paddingBottom: "10px",
  paddingLeft: "var(--spacing-8)",
  paddingRight: "var(--spacing-8)",
  flexShrink: 0,
  cursor: "pointer",
  background: "none",
  border: "none",
  borderBottom: "4px solid transparent",
  boxSizing: "border-box",
};

const CATEGORY_SELECTED_STYLE: CSSProperties = {
  borderBottomColor: "var(--color-interactive-primary)",
};

const CATEGORY_LABEL_BASE_STYLE: CSSProperties = {
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--font-size-24)",
  lineHeight: "var(--line-height-36)",
  fontWeight: "var(--font-weight-bold)" as CSSProperties["fontWeight"],
  whiteSpace: "nowrap",
};

export function CategoryItem({ label, state, onClick }: CategoryItemProps) {
  const isSelected = state === "selected";

  return (
    <button
      style={{
        ...CATEGORY_BASE_STYLE,
        ...(isSelected ? CATEGORY_SELECTED_STYLE : {}),
      }}
      onClick={onClick}
    >
      <span
        style={{
          ...CATEGORY_LABEL_BASE_STYLE,
          color: isSelected
            ? "var(--color-text-primary)"
            : "var(--color-text-disabled)",
        }}
      >
        {label}
      </span>
    </button>
  );
}

// NavigationBar

export interface NavigationBarProps {
  /** 카테고리 레이블 배열. 기본값: ["커뮤니티"] (Figma 원본) */
  categories?: string[];
  /** 현재 선택된 카테고리 인덱스 */
  activeCategoryIndex: number;
  /** 로그인 상태. 'login'이면 로그아웃 버튼, 'logout'이면 로그인 버튼 표시 */
  authState: "login" | "logout";
  /** 카테고리 클릭 핸들러 */
  onCategoryClick?: (index: number) => void;
  /** 로그인/로그아웃 버튼 클릭 핸들러 */
  onAuthClick?: () => void;
  className?: string;
}

const NAV_OUTER_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  paddingTop: "var(--spacing-16)",
  paddingLeft: "10px",
  paddingRight: "10px",
  width: "100%",
  boxSizing: "border-box",
  borderBottom: "1px solid var(--color-background-muted)",
  backgroundColor: "var(--color-background-default)",
};

const NAV_INNER_STYLE: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  maxWidth: "840px",
  width: "100%",
  paddingTop: "var(--spacing-2)",
  overflowX: "auto",
  flexShrink: 0,
  filter: "drop-shadow(0px 1px 0px rgba(93, 93, 93, 0.08))",
};

const DEFAULT_CATEGORIES = ["커뮤니티"];

export function NavigationBar({
  categories = DEFAULT_CATEGORIES,
  activeCategoryIndex,
  authState,
  onCategoryClick,
  onAuthClick,
  className,
}: NavigationBarProps) {
  const authLabel = authState === "login" ? "로그아웃" : "로그인";

  return (
    <nav style={NAV_OUTER_STYLE} className={className}>
      <div style={NAV_INNER_STYLE}>
        <div style={{ display: "flex", gap: 0 }}>
          {categories.map((label, index) => (
            <CategoryItem
              key={label}
              label={label}
              state={index === activeCategoryIndex ? "selected" : "default"}
              onClick={() => onCategoryClick?.(index)}
            />
          ))}
        </div>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <Button variant="core-light" size="md" onClick={onAuthClick}>
            {authLabel}
          </Button>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              borderRadius: "var(--radius-md)",
              boxShadow: "inset 0px -1px 0px 0px rgba(93, 93, 93, 0.08)",
            }}
          />
        </div>
      </div>
    </nav>
  );
}
