import { useState, type CSSProperties, type MouseEventHandler } from "react";

export interface LoginSignProps {
  /** 회원가입 유도 메시지. 기본값: "아직 피그마피디아 회원이 아니세요?" */
  message?: string;
  /** 회원가입 버튼 라벨. 기본값: "회원가입" */
  actionLabel?: string;
  /** 회원가입 버튼 클릭 핸들러 */
  onAction?: MouseEventHandler<HTMLButtonElement>;
  /** 외부 wrapper에 병합할 추가 className */
  className?: string;
}

const WRAPPER_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "var(--spacing-8)",
  paddingTop: "var(--spacing-12)",
  paddingBottom: "var(--spacing-12)",
  width: "100%",
  boxSizing: "border-box",
};

const MESSAGE_STYLE: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-caption-lg-size)",
  lineHeight: "var(--text-caption-lg-line-height)",
  fontWeight: "var(--font-weight-medium)" as CSSProperties["fontWeight"],
  color: "var(--color-text-tertiary)",
  textAlign: "center",
};

const BUTTON_BASE_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--spacing-4)",
  height: "32px",
  paddingLeft: "var(--spacing-12)",
  paddingRight: "var(--spacing-12)",
  paddingTop: "var(--spacing-8)",
  paddingBottom: "var(--spacing-8)",
  borderRadius: "var(--radius-md)",
  border: "none",
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-caption-lg-size)",
  lineHeight: "var(--text-caption-lg-line-height)",
  fontWeight: "var(--font-weight-bold)" as CSSProperties["fontWeight"],
  color: "var(--color-content-strong)",
  cursor: "pointer",
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  outline: "none",
  transition: "background-color 120ms ease-in-out",
};

export function LoginSign({
  message = "아직 피그마피디아 회원이 아니세요?",
  actionLabel = "회원가입",
  onAction,
  className,
}: LoginSignProps) {
  const [isHovered, setIsHovered] = useState(false);

  const buttonStyle: CSSProperties = {
    ...BUTTON_BASE_STYLE,
    backgroundColor: isHovered
      ? "var(--color-gray-305)"
      : "var(--color-background-muted)",
  };

  return (
    <div style={WRAPPER_STYLE} className={className}>
      <p style={MESSAGE_STYLE}>{message}</p>
      <button
        type="button"
        className="btn-focus"
        style={buttonStyle}
        onClick={onAction}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {actionLabel}
      </button>
    </div>
  );
}
