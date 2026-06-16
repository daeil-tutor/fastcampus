import { useState, type CSSProperties } from "react";
import { NavigationBar } from "../components/ui/NavigationBar";
import { PostFilterHeader } from "../components/ui/PostFilterHeader";
import { PostCard } from "../components/ui/PostCard";
import type { PostCardProps } from "../components/ui/PostCard";
import { Divider } from "../components/ui/Divider";

export interface HomePageProps {
  className?: string;
}

const PAGE_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  paddingTop: "var(--spacing-32)",
  paddingBottom: "var(--spacing-32)",
  width: "100%",
  minHeight: "100vh",
  boxSizing: "border-box",
  backgroundColor: "var(--color-background-default)",
  fontFamily: "var(--font-family-base)",
};

const FEED_CONTAINER_STYLE: CSSProperties = {
  display: "flex",
  justifyContent: "center",
  paddingTop: "var(--spacing-48)",
  width: "100%",
};

const BODY_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  width: "840px",
  margin: "0 auto",
};

const POST_LIST_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  width: "100%",
};

const NOTICE_PREVIEW =
  "안녕하세요, 피그마피디아 운영팀입니다. 커뮤니티가 점점 성장하면서 새롭게 정책을 정비하게 되었습니다. 앞으로 게시글 작성 시 카테고리를 필수로 선택해 주셔야 하며, 홍보성 게시글은 '홍보/공유' 카테고리 외 게시판에 올리실 경우 별도 안내 없이 이동 조치될 수 있습니다. 커뮤니티가 더 건강하게 운영될 수 있도록 멤버 여러분의 협조 부탁드립니다. 문의사항은 운영 DM으로 남겨주세요.";

const DESIGN_PREVIEW =
  "피그마피디아(Figmapedia)는 Figma 중심의 디자인 지식, 템플릿, 프로세스, 그리고 AI 기반 워크플로우를 체계적으로 정리•아카이빙하는 크리에이티브 지식 플랫폼입니다.";

const POST_TITLE = "피그마 커뮤니티는 역시 피그마피디아";

const POSTS: PostCardProps[] = [
  {
    title: POST_TITLE,
    preview: NOTICE_PREVIEW,
    timeAgo: "1분 전",
    showThum: true,
    imageType: 1,
    chips: [{ type: "notice", label: "공지사항" }],
    viewcount: "0",
    likecount: "0",
  },
  {
    title: POST_TITLE,
    preview: DESIGN_PREVIEW,
    timeAgo: "1분 전",
    showThum: true,
    imageType: 2,
    chips: [{ type: "category", label: "디자인" }],
    viewcount: "0",
    likecount: "0",
  },
  {
    title: POST_TITLE,
    preview: NOTICE_PREVIEW,
    timeAgo: "1분 전",
    showThum: true,
    imageType: 3,
    chips: [{ type: "notice", label: "공지사항" }],
    viewcount: "0",
    likecount: "0",
  },
  {
    title: POST_TITLE,
    preview: DESIGN_PREVIEW,
    timeAgo: "1분 전",
    showThum: true,
    imageType: 4,
    chips: [
      { type: "notice", label: "공지사항" },
      { type: "category", label: "디자인" },
    ],
    viewcount: "0",
    likecount: "0",
  },
  {
    title: POST_TITLE,
    preview: NOTICE_PREVIEW,
    timeAgo: "1분 전",
    showThum: true,
    imageType: 5,
    chips: [{ type: "category", label: "디자인" }],
    viewcount: "0",
    likecount: "0",
  },
  {
    title: POST_TITLE,
    preview: DESIGN_PREVIEW,
    timeAgo: "1분 전",
    showThum: true,
    imageType: 6,
    chips: [{ type: "category", label: "디자인" }],
    viewcount: "0",
    likecount: "0",
  },
];

const SORT_ITEMS = [{ label: "최신글" }, { label: "인기글" }];

export function HomePage({ className }: HomePageProps) {
  const [activeSortIndex, setActiveSortIndex] = useState(0);
  const [searchValue, setSearchValue] = useState("");

  return (
    <div style={PAGE_STYLE} className={className}>
      <NavigationBar authState="logout" activeCategoryIndex={0} />
      <div style={FEED_CONTAINER_STYLE}>
        <div style={BODY_STYLE}>
          <PostFilterHeader
            title="전체 게시글"
            sortItems={SORT_ITEMS}
            activeSortIndex={activeSortIndex}
            onSortChange={setActiveSortIndex}
            searchValue={searchValue}
            onSearchChange={setSearchValue}
            searchPlaceholder="제목, 내용, 작성자"
            writeLabel="글쓰기"
          />
          <Divider orientation="horizontal" />
          <div style={POST_LIST_STYLE}>
            {POSTS.map((post, index) => (
              <div key={index}>
                <PostCard {...post} />
                <Divider orientation="horizontal" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
