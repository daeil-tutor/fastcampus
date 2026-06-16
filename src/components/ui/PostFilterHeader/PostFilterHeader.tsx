import type { CSSProperties } from "react";
import { Button } from "../Button";
import { SearchBar } from "../SearchBar";
import { SortTab } from "../SortTab";

export interface PostFilterHeaderSortItem {
  label: string;
}

export interface PostFilterHeaderProps {
  /** 제목. 기본 "전체 게시글" */
  title?: string;
  /** 정렬 탭 아이템 목록 */
  sortItems: PostFilterHeaderSortItem[];
  /** 선택된 정렬 탭 인덱스 */
  activeSortIndex: number;
  /** 정렬 탭 변경 콜백 */
  onSortChange?: (index: number) => void;
  /** 검색 입력값 (controlled) */
  searchValue?: string;
  /** 검색 입력 변경 콜백 */
  onSearchChange?: (value: string) => void;
  /** 검색바 placeholder. 기본 "제목, 내용, 작성자" */
  searchPlaceholder?: string;
  /** "글쓰기" 버튼 클릭 콜백 */
  onWriteClick?: () => void;
  /** 글쓰기 버튼 텍스트. 기본 "글쓰기" */
  writeLabel?: string;
  className?: string;
}

const CONTAINER_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  gap: "var(--spacing-12)",
  width: "100%",
  boxSizing: "border-box",
};

const ROW_STYLE: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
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

export function PostFilterHeader({
  title = "전체 게시글",
  sortItems,
  activeSortIndex,
  onSortChange,
  searchValue,
  onSearchChange,
  searchPlaceholder = "제목, 내용, 작성자",
  onWriteClick,
  writeLabel = "글쓰기",
  className,
}: PostFilterHeaderProps) {
  return (
    <header style={CONTAINER_STYLE} className={className}>
      <div style={ROW_STYLE}>
        <h2 style={TITLE_STYLE}>{title}</h2>
        <Button variant="core" size="md" onClick={onWriteClick}>
          {writeLabel}
        </Button>
      </div>
      <div style={ROW_STYLE}>
        <SortTab
          items={sortItems}
          activeIndex={activeSortIndex}
          onItemClick={onSortChange}
        />
        <SearchBar
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={onSearchChange}
        />
      </div>
    </header>
  );
}
