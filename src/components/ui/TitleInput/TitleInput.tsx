import {
  useId,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FocusEventHandler,
} from "react";
import { Icon } from "../Icon";

export type TitleInputType = "text" | "email" | "password";

export interface TitleInputProps {
  /** 인풋 상단의 라벨 텍스트 */
  label: string;
  /** 인풋 값 (controlled) */
  value?: string;
  /** 값 변경 콜백 (변경된 문자열 전달) */
  onChange?: (value: string) => void;
  /** placeholder 텍스트 */
  placeholder?: string;
  /** 라벨/입력 아래 보조 설명 텍스트 */
  helperText?: string;
  /** 에러 메시지. truthy일 때 에러 상태 시각화와 aria-invalid="true" 적용 */
  error?: string;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 입력 타입 */
  type?: TitleInputType;
  /** 인풋 element id. 미지정 시 useId()로 자동 생성 */
  id?: string;
  /** 폼 필드 name */
  name?: string;
  /** 자동 포커스 */
  autoFocus?: boolean;
  /** 컨테이너에 병합할 추가 className */
  className?: string;
  /** 포커스 이벤트 핸들러 */
  onFocus?: FocusEventHandler<HTMLInputElement>;
  /** 블러 이벤트 핸들러 */
  onBlur?: FocusEventHandler<HTMLInputElement>;
}

const WRAPPER_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  gap: "var(--spacing-2)",
  width: "100%",
  maxWidth: 840,
  boxSizing: "border-box",
};

const LABEL_AREA_STYLE: CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "var(--spacing-4)",
  width: "100%",
  boxSizing: "border-box",
};

// Figma 노드 783:3924: 4 variant 전부 라벨은 동일 스타일 (Bold 14/21, text-primary).
const LABEL_TEXT_STYLE: CSSProperties = {
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-body-sm-size)",
  lineHeight: "var(--text-body-sm-line-height)",
  fontWeight: "var(--font-weight-bold)" as CSSProperties["fontWeight"],
  color: "var(--color-text-primary)",
  margin: 0,
};

const HELPER_AREA_STYLE: CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "var(--spacing-4)",
  width: "100%",
  boxSizing: "border-box",
};

const HELPER_TEXT_BASE_STYLE: CSSProperties = {
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-caption-lg-size)",
  lineHeight: "var(--text-caption-lg-line-height)",
  margin: 0,
};

function getInputBoxStyle(args: {
  isFocused: boolean;
  isError: boolean;
  isDisabled: boolean;
}): CSSProperties {
  const { isFocused, isError, isDisabled } = args;

  // Figma 노드 783:3924 정합:
  //  - default/disabled border: --color-border-default
  //  - focus border: --color-interactive-primaryhover (#0958d9)
  //  - error border: --color-interactive-destructivehover
  //  - disabled 배경: 흰색 유지 (--color-background-default)
  let borderColor = "var(--color-border-default)";
  if (isError) {
    borderColor = "var(--color-interactive-destructivehover)";
  } else if (isFocused) {
    borderColor = "var(--color-interactive-primaryhover)";
  }

  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--spacing-8)",
    width: "100%",
    boxSizing: "border-box",
    paddingTop: "var(--spacing-12)",
    paddingBottom: "var(--spacing-12)",
    paddingLeft: "var(--spacing-16)",
    paddingRight: "var(--spacing-16)",
    border: `1px solid ${borderColor}`,
    borderRadius: "var(--radius-md)",
    backgroundColor: "var(--color-background-default)",
    cursor: isDisabled ? "not-allowed" : "text",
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
    fontSize: "var(--text-body-lg-size)",
    lineHeight: "var(--text-body-lg-line-height)",
    fontWeight: "var(--font-weight-regular)" as CSSProperties["fontWeight"],
    color: isDisabled
      ? "var(--color-text-tertiary)"
      : "var(--color-text-primary)",
    cursor: isDisabled ? "not-allowed" : "text",
  };
}

function getHelperTextStyle(args: {
  isError: boolean;
  isFocused: boolean;
  isDisabled: boolean;
}): CSSProperties {
  const { isError, isFocused, isDisabled } = args;

  // Figma 노드 783:3924 정합: 4 variant 모두 helper는 Medium 13/20.
  const base: CSSProperties = {
    ...HELPER_TEXT_BASE_STYLE,
    fontWeight: "var(--font-weight-medium)" as CSSProperties["fontWeight"],
  };

  if (isError) {
    return { ...base, color: "var(--color-interactive-destructivehover)" };
  }

  if (isFocused && !isDisabled) {
    return { ...base, color: "var(--color-interactive-primaryhover)" };
  }

  return { ...base, color: "var(--color-text-tertiary)" };
}

export function TitleInput({
  label,
  value,
  onChange,
  placeholder,
  helperText,
  error,
  disabled = false,
  type = "text",
  id,
  name,
  autoFocus,
  className,
  onFocus,
  onBlur,
}: TitleInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const [isFocused, setIsFocused] = useState(false);

  const isError = Boolean(error);
  const isDisabled = disabled;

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

  const describedBy = isError ? errorId : helperText ? helperId : undefined;

  return (
    <div style={WRAPPER_STYLE} className={className}>
      <div style={LABEL_AREA_STYLE}>
        <label htmlFor={inputId} style={LABEL_TEXT_STYLE}>
          {label}
        </label>
      </div>

      <div
        style={getInputBoxStyle({
          isFocused: isFocused && !isDisabled,
          isError,
          isDisabled,
        })}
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
          disabled={isDisabled}
          autoFocus={autoFocus}
          aria-invalid={isError || undefined}
          aria-describedby={describedBy}
          style={getInputStyle(isDisabled)}
        />
        {/* Figma 노드 783:3924 모든 variant에 고정 표시되는 디자인 시스템 iconview 아이콘 */}
        <Icon name="iconview" size={16} color="var(--color-text-tertiary)" />
      </div>

      {isError ? (
        <div style={HELPER_AREA_STYLE}>
          <p
            id={errorId}
            role="alert"
            style={getHelperTextStyle({
              isError: true,
              isFocused,
              isDisabled,
            })}
          >
            {error}
          </p>
        </div>
      ) : helperText ? (
        <div style={HELPER_AREA_STYLE}>
          <p
            id={helperId}
            style={getHelperTextStyle({
              isError: false,
              isFocused,
              isDisabled,
            })}
          >
            {helperText}
          </p>
        </div>
      ) : null}
    </div>
  );
}
