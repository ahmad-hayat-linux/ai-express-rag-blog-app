import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import client from "../api/client";
import NavigationBar from "../components/NavigationBar";
import LoadingState from "../components/LoadingState";
import { API_ENDPOINTS, DATE_FORMATS, POST_DETAIL_COPY, ROUTES } from "../constant";
import type { ApiResponse, Post } from "../types";
import { getErrorMessage } from "../utils/getErrorMessage";

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const owner = post?.User?.name || post?.User?.email || POST_DETAIL_COPY.UNKNOWN_OWNER;

  useEffect(() => {
    if (!id) {
      setError(POST_DETAIL_COPY.LOAD_ERROR);
      setLoading(false);
      return;
    }

    const fetchPost = async (postId: string): Promise<void> => {
      setLoading(true);
      setError("");
      try {
        const res = await client.get<ApiResponse<Post | null>>(API_ENDPOINTS.POST_BY_ID(postId));
        setPost(res.data.data);
      } catch (err: unknown) {
        setError(getErrorMessage(err, POST_DETAIL_COPY.LOAD_ERROR));
      } finally {
        setLoading(false);
      }
    };

    void fetchPost(id);
  }, [id]);

  return (
    <div>
      <NavigationBar />
      <div className="page post-detail-page">
        <Link className="back-link" to={ROUTES.POSTS}>
          {POST_DETAIL_COPY.BACK_TO_POSTS}
        </Link>

        {loading && <LoadingState label={POST_DETAIL_COPY.LOADING} />}
        {error && <p className="error-text">{error}</p>}

        {!loading && !error && !post && (
          <p className="empty-state">{POST_DETAIL_COPY.EMPTY}</p>
        )}

        {post && (
          <article className="post-detail">
            <header className="post-detail-header">
              <div className="post-detail-byline">
                <span className="post-detail-avatar" aria-hidden="true">
                  {owner.charAt(0).toUpperCase()}
                </span>
                <div className="post-detail-ownerline">
                  <p className="post-owner">
                    <span>{POST_DETAIL_COPY.OWNER_LABEL}</span>
                    <strong>{owner}</strong>
                  </p>
                  {post.createdAt && (
                    <time className="post-detail-date" dateTime={post.createdAt}>
                      {new Date(post.createdAt).toLocaleDateString(undefined, DATE_FORMATS.POST_DETAIL)}
                    </time>
                  )}
                </div>
              </div>
              <h1>{post.title}</h1>
            </header>
            <div className="post-detail-content">{post.content}</div>
          </article>
        )}
      </div>
    </div>
  );
};

export default PostDetail;