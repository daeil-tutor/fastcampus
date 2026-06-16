import {
  useState,
  type CSSProperties,
  type ReactNode,
  type MouseEventHandler,
} from "react";
import { Icon, type IconName } from "../Icon";

export type ButtonVariant =
  | "core"
  | "core-light"
  | "mono"
  | "mono-light"
  | "warning"
  | "warning-light"
  | "outline";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  /** 버튼 스타일 변형. 기본값: 'core' */
  variant?: ButtonVariant;
  /** 버튼 크기. 기본값: 'md' */
  size?: ButtonSize;
  /** true이면 아이콘 전용 정사각형 버튼 (Figma type=icon). icon prop과 함께 사용. */
  iconOnly?: boolean;
  /** iconOnly=true일 때 표시할 아이콘 (Figma type=icon) */
  icon?: IconName;
  /** 텍스트 버튼 앞에 오는 아이콘 (Figma type=label의 leading icon). iconOnly=false일 때만 유효. */
  leadingIcon?: IconName;
  disabled?: boolean;
  children?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
  "aria-label"?: string;
  type?: "button" | "submit" | "reset";
}

const BASE_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  border: "none",
  cursor: "pointer",
  fontFamily: "var(--font-family-base)",
  padding: 0,
  outline: "none",
  boxSizing: "border-box",
  flexShrink: 0,
};

function getVariantStyle(
  variant: ButtonVariant,
  isHovered: boolean,
  disabled: boolean,
): CSSProperties {
  if (disabled) {
    return {
      backgroundColor: "var(--color-gray-305)",
      color: "var(--color-text-disabled)",
      cursor: "not-allowed",
      border: "none",
    };
  }

  const styles: Record<
    ButtonVariant,
    { normal: CSSProperties; hover: CSSProperties }
  > = {
    core: {
      normal: {
        backgroundColor: "var(--color-interactive-primary)",
        color: "var(--color-text-onbrand)",
      },
      hover: {
        backgroundColor: "var(--color-interactive-primaryhover)",
        color: "var(--color-text-onbrand)",
      },
    },
    "core-light": {
      normal: {
        backgroundColor: "var(--color-background-brandsubtle)",
        color: "var(--color-interactive-primary)",
      },
      hover: {
        backgroundColor: "var(--color-blue-120)",
        color: "var(--color-interactive-primary)",
      },
    },
    mono: {
      normal: {
        backgroundColor: "var(--color-gray-1000)",
        color: "var(--color-text-onbrand)",
      },
      hover: {
        backgroundColor: "var(--color-gray-900)",
        color: "var(--color-text-onbrand)",
      },
    },
    "mono-light": {
      normal: {
        backgroundColor: "var(--color-gray-305)",
        color: "var(--color-text-primary)",
      },
      hover: {
        backgroundColor: "var(--color-gray-360)",
        color: "var(--color-text-primary)",
      },
    },
    warning: {
      normal: {
        backgroundColor: "var(--color-interactive-destructive)",
        color: "var(--color-text-onbrand)",
      },
      hover: {
        backgroundColor: "var(--color-interactive-destructivehover)",
        color: "var(--color-text-onbrand)",
      },
    },
    "warning-light": {
      normal: {
        backgroundColor: "var(--color-background-danger)",
        color: "var(--color-interactive-destructive)",
      },
      hover: {
        backgroundColor: "var(--color-red-300)",
        color: "var(--color-interactive-destructive)",
      },
    },
    outline: {
      normal: {
        backgroundColor: "transparent",
        color: "var(--color-text-primary)",
        border: "1px solid var(--color-border-default)",
      },
      hover: {
        backgroundColor: "var(--color-gray-305)",
        color: "var(--color-text-primary)",
        border: "1px solid var(--color-border-default)",
      },
    },
  };

  return isHovered ? styles[variant].hover : styles[variant].normal;
}

const SIZE_HEIGHTS: Record<ButtonSize, string> = {
  sm: "32px",
  md: "44px",
  lg: "56px",
};

const SIZE_PADDING_LABEL: Record<ButtonSize, string> = {
  sm: "var(--spacing-12)",
  md: "var(--spacing-16)",
  lg: "var(--spacing-24)",
};

const SIZE_FONT: Record<ButtonSize, CSSProperties> = {
  sm: { fontSize: "var(--font-size-12)", lineHeight: "var(--line-height-18)" },
  md: { fontSize: "var(--font-size-14)", lineHeight: "var(--line-height-20)" },
  lg: { fontSize: "var(--font-size-16)", lineHeight: "var(--line-height-24)" },
};

const SIZE_RADIUS: Record<ButtonSize, string> = {
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-md)",
};

const SIZE_GAP: Record<ButtonSize, string> = {
  sm: "var(--spacing-4)",
  md: "var(--spacing-8)",
  lg: "var(--spacing-8)",
};

function getSizeStyle(size: ButtonSize, iconOnly: boolean): CSSProperties {
  const height = SIZE_HEIGHTS[size];

  if (iconOnly) {
    return {
      width: height,
      height,
      borderRadius: SIZE_RADIUS[size],
    };
  }

  return {
    height,
    paddingLeft: SIZE_PADDING_LABEL[size],
    paddingRight: SIZE_PADDING_LABEL[size],
    ...SIZE_FONT[size],
    fontWeight: "var(--font-weight-medium)" as CSSProperties["fontWeight"],
    borderRadius: SIZE_RADIUS[size],
    gap: SIZE_GAP[size],
  };
}

// icon_size = height - (py × 2): sm=32-8×2=16, md=44-12×2=20, lg=56-16×2=24
const ICON_SIZES: Record<ButtonSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
};

export function Button({
  variant = "core",
  size = "md",
  iconOnly = false,
  icon,
  leadingIcon,
  disabled = false,
  children,
  onClick,
  className,
  "aria-label": ariaLabel,
  type = "button",
}: ButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (iconOnly && !ariaLabel && import.meta.env.DEV) {
    console.warn("[Button] iconOnly=true일 때 aria-label을 제공해야 합니다.");
  }

  const computedStyle: CSSProperties = {
    ...BASE_STYLE,
    ...getSizeStyle(size, iconOnly),
    ...getVariantStyle(variant, isHovered, disabled),
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={["btn-focus", className].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
      style={computedStyle}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {iconOnly ? (
        // Figma type=icon: 아이콘만 표시
        icon && (
          <Icon name={icon} size={ICON_SIZES[size]} color="currentColor" />
        )
      ) : (
        // Figma type=label: leading icon + 텍스트
        <>
          {leadingIcon && (
            <Icon
              name={leadingIcon}
              size={ICON_SIZES[size]}
              color="currentColor"
            />
          )}
          {children}
        </>
      )}
    </button>
  );
}
