import type { CSSProperties } from "react";
import { Chip } from "../Chip";
import type { ChipType } from "../Chip";
import { PostCardImage } from "../PostCardImage";
import type { PostCardImageType } from "../PostCardImage";
import { PostCardStats } from "../PostCardStats";

export interface PostCardChip {
  type: ChipType;
  label: string;
}

export interface PostCardProps {
  title: string;
  preview: string;
  timeAgo: string;
  showThum?: boolean;
  imageType?: PostCardImageType;
  chips?: PostCardChip[];
  viewcount?: string;
  likecount?: string;
  className?: string;
}

const CARD_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--spacing-12)",
  paddingTop: "var(--spacing-24)",
  paddingBottom: "var(--spacing-24)",
  fontFamily: "var(--font-family-base)",
  boxSizing: "border-box",
};

const CONTENT_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--spacing-8)",
};

const CHIP_AREA_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  gap: "var(--spacing-4)",
};

const BODY_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  gap: "var(--spacing-16)",
  alignItems: "flex-start",
};

const TEXT_CONTENT_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--spacing-8)",
  flex: 1,
  minWidth: 0,
};

const TITLE_STYLE: CSSProperties = {
  color: "var(--color-text-primary)",
  fontSize: "var(--font-size-18)",
  fontWeight: "var(--font-weight-bold)",
  lineHeight: "var(--line-height-27)",
  margin: 0,
  overflow: "hidden",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
};

const PREVIEW_STYLE: CSSProperties = {
  color: "var(--color-content-default)",
  fontSize: "var(--font-size-16)",
  fontWeight: "var(--font-weight-regular)",
  lineHeight: "var(--line-height-24)",
  margin: 0,
  overflow: "hidden",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
};

const FOOTER_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
};

const TIME_AGO_STYLE: CSSProperties = {
  color: "var(--color-text-secondary)",
  fontSize: "var(--font-size-13)",
  fontWeight: "var(--font-weight-medium)",
  lineHeight: "var(--line-height-20)",
};

export function PostCard({
  title,
  preview,
  timeAgo,
  showThum = true,
  imageType = 1,
  chips = [],
  viewcount = "0",
  likecount = "0",
  className,
}: PostCardProps) {
  return (
    <article className={className} style={CARD_STYLE}>
      <div style={CONTENT_STYLE}>
        {chips.length > 0 && (
          <div style={CHIP_AREA_STYLE}>
            {chips.map((chip, index) => (
              <Chip key={index} type={chip.type} label={chip.label} />
            ))}
          </div>
        )}
        <div style={BODY_STYLE}>
          <div style={TEXT_CONTENT_STYLE}>
            <p style={TITLE_STYLE}>{title}</p>
            <p style={PREVIEW_STYLE}>{preview}</p>
          </div>
          {showThum && <PostCardImage type={imageType} alt={title} />}
        </div>
      </div>
      <div style={FOOTER_STYLE}>
        <PostCardStats viewcount={viewcount} likecount={likecount} />
        <span style={TIME_AGO_STYLE}>{timeAgo}</span>
      </div>
    </article>
  );
}
