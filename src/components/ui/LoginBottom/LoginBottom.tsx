import { type CSSProperties, type MouseEventHandler } from "react";
import { LoginSetup } from "../LoginSetup";
import { LoginSign } from "../LoginSign";

export interface LoginBottomProps {
  /** "로그인 유지" 체크박스 라벨. 기본값: "로그인 유지" */
  rememberLabel?: string;
  /** 체크박스 체크 상태 (controlled) */
  rememberChecked?: boolean;
  /** 체크박스 초기 상태 (uncontrolled). 기본값: true */
  defaultRememberChecked?: boolean;
  /** 체크박스 변경 콜백 */
  onRememberChange?: (checked: boolean) => void;
  /** 비밀번호 찾기 버튼 라벨. 기본값: "비밀번호 찾기" */
  forgotLabel?: string;
  /** 비밀번호 찾기 버튼 클릭 핸들러 */
  onForgotClick?: MouseEventHandler<HTMLButtonElement>;
  /** 회원가입 안내 메시지. 기본값: "아직 피그마피디아 회원이 아니세요?" */
  signMessage?: string;
  /** 회원가입 버튼 라벨. 기본값: "회원가입" */
  signActionLabel?: string;
  /** 회원가입 버튼 클릭 핸들러 */
  onSignAction?: MouseEventHandler<HTMLButtonElement>;
  /** 외부 wrapper에 병합할 추가 className */
  className?: string;
}

const WRAPPER_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  gap: "var(--spacing-8)",
  width: "100%",
  boxSizing: "border-box",
};

export function LoginBottom({
  rememberLabel,
  rememberChecked,
  defaultRememberChecked,
  onRememberChange,
  forgotLabel,
  onForgotClick,
  signMessage,
  signActionLabel,
  onSignAction,
  className,
}: LoginBottomProps) {
  return (
    <div style={WRAPPER_STYLE} className={className}>
      <LoginSetup
        rememberLabel={rememberLabel}
        rememberChecked={rememberChecked}
        defaultRememberChecked={defaultRememberChecked}
        onRememberChange={onRememberChange}
        forgotLabel={forgotLabel}
        onForgotClick={onForgotClick}
      />
      <LoginSign
        message={signMessage}
        actionLabel={signActionLabel}
        onAction={onSignAction}
      />
    </div>
  );
}
