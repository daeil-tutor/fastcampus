import type { CSSProperties } from "react";
import { SearchBar } from "../SearchBar";
import { SortTab } from "../SortTab";
import type { SortTabItem } from "../SortTab";

export interface ToolbarProps {
  /** 정렬 탭 아이템 목록 */
  sortItems: SortTabItem[];
  /** 선택된 정렬 탭 인덱스 */
  activeSortIndex: number;
  onSortItemClick?: (index: number) => void;
  /** 검색 placeholder */
  searchPlaceholder?: string;
  /** 검색 입력값 (controlled) */
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  className?: string;
}

const CONTAINER_STYLE: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "840px",
};

export function Toolbar({
  sortItems,
  activeSortIndex,
  onSortItemClick,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  className,
}: ToolbarProps) {
  return (
    <div style={CONTAINER_STYLE} className={className}>
      <SortTab
        items={sortItems}
        activeIndex={activeSortIndex}
        onItemClick={onSortItemClick}
      />
      <SearchBar
        placeholder={searchPlaceholder}
        value={searchValue}
        onChange={onSearchChange}
      />
    </div>
  );
}
