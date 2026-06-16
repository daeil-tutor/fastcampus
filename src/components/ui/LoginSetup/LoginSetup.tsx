import { useState, type CSSProperties, type MouseEventHandler } from "react";
import { Checkbox } from "../Checkbox";

export interface LoginSetupProps {
  /** "로그인 유지" 체크박스 라벨. 기본값: "로그인 유지" */
  rememberLabel?: string;
  /** 체크박스 체크 상태 (controlled). 미지정 시 uncontrolled */
  rememberChecked?: boolean;
  /** 체크박스 초기 상태 (uncontrolled). 기본값: true (Figma 기본 시각) */
  defaultRememberChecked?: boolean;
  /** 체크박스 변경 콜백 */
  onRememberChange?: (checked: boolean) => void;
  /** 비밀번호 찾기 버튼 라벨. 기본값: "비밀번호 찾기" */
  forgotLabel?: string;
  /** 비밀번호 찾기 버튼 클릭 핸들러 */
  onForgotClick?: MouseEventHandler<HTMLButtonElement>;
  /** 외부 wrapper에 병합할 추가 className */
  className?: string;
}

const WRAPPER_STYLE: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  boxSizing: "border-box",
  fontFamily: "var(--font-family-base)",
};

const FORGOT_BUTTON_BASE_STYLE: CSSProperties = {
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
  border: "1px solid var(--color-border-default)",
  backgroundColor: "var(--color-background-default)",
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-caption-lg-size)",
  lineHeight: "var(--text-caption-lg-line-height)",
  fontWeight: "var(--font-weight-bold)" as CSSProperties["fontWeight"],
  color: "var(--color-content-strong)",
  cursor: "pointer",
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  outline: "none",
  transition:
    "background-color 120ms ease-in-out, border-color 120ms ease-in-out",
};

export function LoginSetup({
  rememberLabel = "로그인 유지",
  rememberChecked,
  defaultRememberChecked = true,
  onRememberChange,
  forgotLabel = "비밀번호 찾기",
  onForgotClick,
  className,
}: LoginSetupProps) {
  const [isForgotHovered, setIsForgotHovered] = useState(false);

  const forgotButtonStyle: CSSProperties = {
    ...FORGOT_BUTTON_BASE_STYLE,
    backgroundColor: isForgotHovered
      ? "var(--color-gray-305)"
      : "var(--color-background-default)",
  };

  return (
    <div style={WRAPPER_STYLE} className={className}>
      <Checkbox
        label={rememberLabel}
        checked={rememberChecked}
        defaultChecked={defaultRememberChecked}
        onChange={onRememberChange}
      />
      <button
        type="button"
        className="btn-focus"
        style={forgotButtonStyle}
        onClick={onForgotClick}
        onMouseEnter={() => setIsForgotHovered(true)}
        onMouseLeave={() => setIsForgotHovered(false)}
      >
        {forgotLabel}
      </button>
    </div>
  );
}
