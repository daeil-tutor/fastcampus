import postImage1 from "../../../image/post-image-1.png";
import postImage2 from "../../../image/post-image-2.png";
import postImage3 from "../../../image/post-image-3.png";
import postImage4 from "../../../image/post-image-4.png";
import postImage5 from "../../../image/post-image-5.png";
import postImage6 from "../../../image/post-image-6.png";

const imageMap: Record<PostImageType, string> = {
  1: postImage1,
  2: postImage2,
  3: postImage3,
  4: postImage4,
  5: postImage5,
  6: postImage6,
};

export type PostImageType = 1 | 2 | 3 | 4 | 5 | 6;

export interface PostImageProps {
  type?: PostImageType;
  alt?: string;
  className?: string;
}

export function PostImage({ type = 1, alt = "", className }: PostImageProps) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "500px",
        height: "319px",
        overflow: "hidden",
        borderRadius: "var(--radius-md)",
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
          borderRadius: "var(--radius-md)",
        }}
      />
    </div>
  );
}
