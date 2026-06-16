import {
  useId,
  useState,
  type CSSProperties,
  type ChangeEvent,
  type FocusEventHandler,
} from "react";
import { PostImage, type PostImageType } from "../PostImage";

export type ContentInputContainerState = "empty" | "filled";

export interface ContentInputContainerProps {
  /** 시각 variant. filled일 때 이미지 슬롯 표시. 기본: 'empty' */
  state?: ContentInputContainerState;
  /** 입력값 (controlled) */
  value?: string;
  /** 값 변경 콜백 */
  onChange?: (value: string) => void;
  /** placeholder. 기본 "게시글 내용을 입력해주세요." */
  placeholder?: string;
  /** state=filled일 때 표시할 PostImage type (1~6) */
  imageType?: PostImageType;
  /** state=filled일 때 PostImage alt */
  imageAlt?: string;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** textarea id. 미지정 시 useId() */
  id?: string;
  /** 폼 name */
  name?: string;
  /** 접근성 라벨 */
  "aria-label"?: string;
  className?: string;
  onFocus?: FocusEventHandler<HTMLTextAreaElement>;
  onBlur?: FocusEventHandler<HTMLTextAreaElement>;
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
    flexDirection: "column",
    alignItems: "stretch",
    gap: "var(--spacing-32)",
    width: "100%",
    height: "766px",
    boxSizing: "border-box",
    paddingTop: "var(--spacing-32)",
    paddingBottom: "var(--spacing-32)",
    paddingLeft: "var(--spacing-24)",
    paddingRight: "var(--spacing-24)",
    border: `1px solid ${borderColor}`,
    borderRadius: "var(--radius-md)",
    backgroundColor,
    transition: "border-color 120ms ease-in-out",
  };
}

function getTextareaStyle(args: {
  state: ContentInputContainerState;
  isDisabled: boolean;
}): CSSProperties {
  const { state, isDisabled } = args;

  let color = "var(--color-content-strong)";
  if (isDisabled) {
    color = "var(--color-text-tertiary)";
  } else if (state === "empty") {
    color = "var(--color-content-strong)";
  }

  return {
    flex: 1,
    width: "100%",
    minHeight: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    padding: 0,
    margin: 0,
    resize: "none",
    fontFamily: "var(--font-family-base)",
    fontSize: "var(--text-body-lg-size)",
    lineHeight: "var(--text-body-lg-line-height)",
    fontWeight:
      "var(--text-body-lg-weight-regular)" as CSSProperties["fontWeight"],
    color,
    cursor: isDisabled ? "not-allowed" : "text",
  };
}

export function ContentInputContainer({
  state = "empty",
  value,
  onChange,
  placeholder = "게시글 내용을 입력해주세요.",
  imageType,
  imageAlt = "",
  disabled = false,
  id,
  name,
  "aria-label": ariaLabel,
  className,
  onFocus,
  onBlur,
}: ContentInputContainerProps) {
  const autoId = useId();
  const textareaId = id ?? autoId;
  const [isFocused, setIsFocused] = useState(false);

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onChange?.(event.target.value);
  }

  function handleFocus(event: React.FocusEvent<HTMLTextAreaElement>) {
    setIsFocused(true);
    onFocus?.(event);
  }

  function handleBlur(event: React.FocusEvent<HTMLTextAreaElement>) {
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
      {state === "filled" && imageType !== undefined && (
        <PostImage type={imageType} alt={imageAlt} />
      )}
      <textarea
        id={textareaId}
        name={name}
        value={value}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel ?? placeholder}
        style={getTextareaStyle({ state, isDisabled: disabled })}
      />
    </div>
  );
}
