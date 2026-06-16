import type { CSSProperties } from "react";

export interface PostWriteHeaderProps {
  /** 제목. 기본 "게시글 쓰기" */
  title?: string;
  /** 부제. 기본 "건전한 커뮤니티를 위해 바른말 고운말을 씁시다." */
  subtitle?: string;
  className?: string;
}

const CONTAINER_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "var(--spacing-12)",
  width: "100%",
  boxSizing: "border-box",
};

const TITLE_STYLE: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-display-lg-size)",
  lineHeight: "var(--text-display-lg-line-height)",
  fontWeight:
    "var(--text-display-lg-weight-bold)" as CSSProperties["fontWeight"],
  color: "var(--color-content-strong)",
};

const SUBTITLE_STYLE: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-family-base)",
  fontSize: "var(--text-title-lg-size)",
  lineHeight: "var(--text-title-lg-line-height)",
  fontWeight:
    "var(--text-title-lg-weight-regular)" as CSSProperties["fontWeight"],
  color: "var(--color-text-secondary)",
};

export function PostWriteHeader({
  title = "게시글 쓰기",
  subtitle = "건전한 커뮤니티를 위해 바른말 고운말을 씁시다.",
  className,
}: PostWriteHeaderProps) {
  return (
    <header style={CONTAINER_STYLE} className={className}>
      <h1 style={TITLE_STYLE}>{title}</h1>
      <p style={SUBTITLE_STYLE}>{subtitle}</p>
    </header>
  );
}
