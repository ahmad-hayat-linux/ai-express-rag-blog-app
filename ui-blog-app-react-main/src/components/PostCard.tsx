import { Link } from "react-router-dom";
import { DATE_FORMATS, POST_CARD_COPY, ROUTES } from "../constant";
import type { PostCardProps } from "../types";

const PostCard = ({ post, index, duplicate = false }: PostCardProps) => {
  const author = post.User?.name || post.User?.email || post.user?.name || post.user?.email || POST_CARD_COPY.UNKNOWN_AUTHOR;

  return (
    <article className="post-card">
      <div className="post-card-meta">
        <span>{POST_CARD_COPY.LABEL} {String(index + 1).padStart(2, "0")}</span>
        {post.createdAt && (
          <time dateTime={post.createdAt}>
            {new Date(post.createdAt).toLocaleDateString(undefined, DATE_FORMATS.CARD)}
          </time>
        )}
      </div>
      <h2>
        {duplicate ? post.title : <Link to={`${ROUTES.POSTS}/${post.id}`}>{post.title}</Link>}
      </h2>
      <p className="post-card-content">{post.content || ""}</p>
      <p className="post-card-author">
        <span>{POST_CARD_COPY.AUTHOR_LABEL}</span>
        <strong>{author}</strong>
      </p>
    </article>
  );
};

export default PostCard;