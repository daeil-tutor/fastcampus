import {
  useId,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FocusEventHandler,
} from "react";

export type InputType = "text" | "email" | "password";

export interface InputProps {
  /** 입력값 (controlled) */
  value?: string;
  /** 값 변경 콜백 */
  onChange?: (value: string) => void;
  /** placeholder 텍스트 */
  placeholder?: string;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 입력 타입 */
  type?: InputType;
  /** 인풋 element id. 미지정 시 useId()로 자동 생성 */
  id?: string;
  /** 폼 필드 name */
  name?: string;
  /** 자동 포커스 */
  autoFocus?: boolean;
  /** 접근성 라벨 */
  "aria-label"?: string;
  /** 컨테이너에 병합할 추가 className */
  className?: string;
  /** 포커스 이벤트 핸들러 */
  onFocus?: FocusEventHandler<HTMLInputElement>;
  /** 블러 이벤트 핸들러 */
  onBlur?: FocusEventHandler<HTMLInputElement>;
}

function getContainerStyle(args: {
  isFocused: boolean;
  isDisabled: boolean;
}): CSSProperties {
  const { isFocused, isDisabled } = args;

  let borderColor = "var(--color-text-disabled)";
  let backgroundColor = "var(--color-background-default)";

  if (isDisabled) {
    backgroundColor = "var(--color-background-muted)";
    borderColor = "var(--color-border-default)";
  } else if (isFocused) {
    borderColor = "var(--color-interactive-primary)";
  }

  return {
    display: "flex",
    alignItems: "center",
    width: "100%",
    height: "64px",
    boxSizing: "border-box",
    paddingTop: "var(--spacing-16)",
    paddingBottom: "var(--spacing-16)",
    paddingLeft: "var(--spacing-24)",
    paddingRight: "var(--spacing-24)",
    border: `1px solid ${borderColor}`,
    borderRadius: "var(--radius-md)",
    backgroundColor,
    transition: "border-color 120ms ease-in-out",
  };
}

function getInputStyle(isDisabled: boolean): CSSProperties {
  return {
    flex: 1,
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    padding: 0,
    margin: 0,
    fontFamily: "var(--font-family-base)",
    fontSize: "var(--text-title-lg-size)",
    lineHeight: "var(--text-title-lg-line-height)",
    fontWeight:
      "var(--text-title-lg-weight-regular)" as CSSProperties["fontWeight"],
    color: isDisabled
      ? "var(--color-text-tertiary)"
      : "var(--color-text-primary)",
    cursor: isDisabled ? "not-allowed" : "text",
  };
}

export function Input({
  value,
  onChange,
  placeholder = "제목을 입력해주세요.",
  disabled = false,
  type = "text",
  id,
  name,
  autoFocus,
  "aria-label": ariaLabel,
  className,
  onFocus,
  onBlur,
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const [isFocused, setIsFocused] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange?.(event.target.value);
  }

  function handleFocus(event: React.FocusEvent<HTMLInputElement>) {
    setIsFocused(true);
    onFocus?.(event);
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    setIsFocused(false);
    onBlur?.(event);
  }

  return (
    <div
      style={getContainerStyle({
        isFocused: isFocused && !disabled,
        isDisabled: disabled,
      })}
      className={className}
    >
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        aria-label={ariaLabel ?? placeholder}
        style={getInputStyle(disabled)}
      />
    </div>
  );
}
