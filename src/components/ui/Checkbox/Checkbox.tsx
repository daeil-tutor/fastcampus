import { useId, useState, type CSSProperties, type ChangeEvent } from "react";

export interface CheckboxProps {
  /** 체크 여부 (controlled). 지정 시 controlled로 동작. */
  checked?: boolean;
  /** 초기 체크 여부 (uncontrolled). `checked`가 없을 때만 사용. 기본값: false */
  defaultChecked?: boolean;
  /** 체크 상태 변경 콜백 */
  onChange?: (checked: boolean) => void;
  /** 비활성화 여부 (React 표준 접근성 API. Figma 디자인에는 별도 variant 없음) */
  disabled?: boolean;
  /** 옆에 표시할 라벨 텍스트 (없으면 라벨 없이 체크박스만 렌더) */
  label?: string;
  /** input element id. 미지정 시 useId()로 자동 생성 */
  id?: string;
  /** 폼 필드 name */
  name?: string;
  /** 폼 필드 value */
  value?: string;
  /** 외부 wrapper에 병합할 추가 className */
  className?: string;
}

const BOX_SIZE = 16;

const WRAPPER_BASE_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--spacing-8)",
  fontFamily: "var(--font-family-base)",
  boxSizing: "border-box",
};

const HIDDEN_INPUT_STYLE: CSSProperties = {
  // 시각적으로 숨기지만 접근성 트리에는 남기기 위해 box 위에 겹쳐서 둠
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  margin: 0,
  padding: 0,
  opacity: 0,
  cursor: "inherit",
};

function getBoxStyle(args: {
  isChecked: boolean;
  isDisabled: boolean;
}): CSSProperties {
  const { isChecked, isDisabled } = args;

  // Figma 디자인 1:1: state=on 은 brand primary, state=off 는 text-disabled(회색).
  // 양쪽 모두 동일 체크 아이콘이 흰색으로 표시됨 (디자인 그대로).
  const backgroundColor = isChecked
    ? "var(--color-interactive-primary)"
    : "var(--color-text-disabled)";

  return {
    position: "relative",
    overflow: "hidden",
    display: "inline-flex",
    width: BOX_SIZE,
    height: BOX_SIZE,
    flexShrink: 0,
    boxSizing: "border-box",
    borderRadius: "var(--radius-xs)",
    backgroundColor,
    cursor: isDisabled ? "not-allowed" : "pointer",
    transition: "background-color 120ms ease-in-out",
  };
}

function getLabelStyle(isDisabled: boolean): CSSProperties {
  return {
    fontSize: "var(--text-body-sm-size)",
    lineHeight: "var(--text-body-sm-line-height)",
    fontWeight: "var(--font-weight-regular)" as CSSProperties["fontWeight"],
    color: isDisabled
      ? "var(--color-text-disabled)"
      : "var(--color-text-primary)",
    cursor: isDisabled ? "not-allowed" : "pointer",
    userSelect: "none",
  };
}

export function Checkbox({
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  label,
  id,
  name,
  value,
  className,
}: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  const isControlled = checked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isChecked = isControlled ? checked : internalChecked;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (disabled) return;
    const next = event.target.checked;
    if (!isControlled) {
      setInternalChecked(next);
    }
    onChange?.(next);
  }

  const boxStyle = getBoxStyle({
    isChecked: Boolean(isChecked),
    isDisabled: disabled,
  });

  // Figma 노드 783:4142 정합: 체크 아이콘 inset (top 21.88% / right 16.67% / bottom 32.29% / left 16.67%)
  // state=on / state=off 모두 동일 흰 체크가 박스 안에 배치됨.
  const checkIconWrapperStyle: CSSProperties = {
    position: "absolute",
    top: "21.88%",
    right: "16.67%",
    bottom: "32.29%",
    left: "16.67%",
    display: "flex",
    color: "var(--color-text-onbrand)",
  };

  return (
    <span
      style={{
        ...WRAPPER_BASE_STYLE,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
      className={className}
    >
      <span style={boxStyle}>
        <input
          id={inputId}
          type="checkbox"
          name={name}
          value={value}
          checked={Boolean(isChecked)}
          onChange={handleChange}
          disabled={disabled}
          style={HIDDEN_INPUT_STYLE}
        />
        <span style={checkIconWrapperStyle} aria-hidden="true">
          <svg
            viewBox="0 0 12 8"
            width="100%"
            height="100%"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: "block" }}
          >
            <path
              d="M11 1L4.33333 7.5L1 4.16667"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
      {label ? (
        <label htmlFor={inputId} style={getLabelStyle(disabled)}>
          {label}
        </label>
      ) : null}
    </span>
  );
}
