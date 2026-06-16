import type { CSSProperties } from "react";

export interface DateProps {
  /** 표시할 날짜 값. Date 객체 또는 문자열 (이미 포맷된 경우) */
  value: Date | string;
  /** 출력 포맷. 기본값: 'YY.MM.DD' (Figma 시안 기준) */
  format?: "YY.MM.DD" | "YYYY.MM.DD";
  className?: string;
}

const ROOT_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-body-sm-size)",
  lineHeight: "var(--text-body-sm-line-height)",
  fontWeight:
    "var(--text-body-sm-weight-regular)" as CSSProperties["fontWeight"],
  color: "var(--color-text-tertiary)",
  whiteSpace: "nowrap",
  margin: 0,
};

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

function formatDate(
  value: Date | string,
  format: "YY.MM.DD" | "YYYY.MM.DD",
): string {
  if (typeof value === "string") {
    return value;
  }
  const yearFull = value.getFullYear();
  const month = pad2(value.getMonth() + 1);
  const day = pad2(value.getDate());
  if (format === "YYYY.MM.DD") {
    return `${yearFull}.${month}.${day}`;
  }
  const yearShort = pad2(yearFull % 100);
  return `${yearShort}.${month}.${day}`;
}

export function Date({ value, format = "YY.MM.DD", className }: DateProps) {
  return (
    <time className={className} style={ROOT_STYLE}>
      {formatDate(value, format)}
    </time>
  );
}
