import postCardImage1 from "../../../image/post-card-image-1.png";
import postCardImage2 from "../../../image/post-card-image-2.png";
import postCardImage3 from "../../../image/post-card-image-3.png";
import postCardImage4 from "../../../image/post-card-image-4.png";
import postCardImage5 from "../../../image/post-card-image-5.png";
import postCardImage6 from "../../../image/post-card-image-6.png";

const imageMap: Record<PostCardImageType, string> = {
  1: postCardImage1,
  2: postCardImage2,
  3: postCardImage3,
  4: postCardImage4,
  5: postCardImage5,
  6: postCardImage6,
};

export type PostCardImageType = 1 | 2 | 3 | 4 | 5 | 6;

export interface PostCardImageProps {
  type?: PostCardImageType;
  alt?: string;
  className?: string;
}

export function PostCardImage({
  type = 1,
  alt = "",
  className,
}: PostCardImageProps) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "160px",
        height: "102px",
        overflow: "hidden",
        borderRadius: "var(--radius-sm)",
        border: "1px solid var(--color-border-default)",
        flexShrink: 0,
      }}
    >
      <img
        src={imageMap[type]}
        alt={alt}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          pointerEvents: "none",
          borderRadius: "var(--radius-sm)",
        }}
      />
    </div>
  );
}
