import { useState, type CSSProperties, type MouseEventHandler } from "react";
import { Icon } from "../Icon";

export interface LoginGoogleProps {
  /** 버튼 라벨. 기본값: "구글로 로그인 하기" */
  label?: string;
  /** 클릭 핸들러 */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** 외부 wrapper에 병합할 추가 className */
  className?: string;
}

const BUTTON_BASE_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--spacing-8)",
  width: "100%",
  paddingLeft: "var(--spacing-16)",
  paddingRight: "var(--spacing-16)",
  paddingTop: "var(--spacing-12)",
  paddingBottom: "var(--spacing-12)",
  borderRadius: "var(--radius-md)",
  border: "none",
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-body-sm-size)",
  lineHeight: "var(--text-body-sm-line-height)",
  fontWeight: "var(--font-weight-bold)" as CSSProperties["fontWeight"],
  color: "var(--color-content-strong)",
  cursor: "pointer",
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  outline: "none",
  transition: "background-color 120ms ease-in-out",
};

export function LoginGoogle({
  label = "구글로 로그인 하기",
  onClick,
  className,
}: LoginGoogleProps) {
  const [isHovered, setIsHovered] = useState(false);

  const buttonStyle: CSSProperties = {
    ...BUTTON_BASE_STYLE,
    backgroundColor: isHovered
      ? "var(--color-gray-305)"
      : "var(--color-background-muted)",
  };

  return (
    <button
      type="button"
      className={["btn-focus", className].filter(Boolean).join(" ")}
      style={buttonStyle}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Icon name="google" size={16} aria-label="Google" />
      {label}
    </button>
  );
}
