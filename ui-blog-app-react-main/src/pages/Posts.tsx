import { useEffect, useRef, useState } from "react";
import client from "../api/client";
import NavigationBar from "../components/NavigationBar";
import LoadingState from "../components/LoadingState";
import PostCard from "../components/PostCard";
import { API_ENDPOINTS, POST_CAROUSEL, POSTS_STRINGS } from "../constant";
import type { ApiResponse, Post } from "../types";
import { getErrorMessage } from "../utils/getErrorMessage";

const Posts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [manualOffset, setManualOffset] = useState(0);
  const [manualMode, setManualMode] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const movePosts = (direction: -1 | 1): void => {
    const track = trackRef.current;
    if (!track) return;

    const currentOffset = manualMode
      ? manualOffset
      : window.getComputedStyle(track).transform === POST_CAROUSEL.NO_TRANSFORM
        ? 0
        : new DOMMatrixReadOnly(window.getComputedStyle(track).transform).m41;
    const firstCard = track.querySelector(POST_CAROUSEL.CARD_SELECTOR);
    const cardGroup = track.querySelector(POST_CAROUSEL.CARD_GROUP_SELECTOR);
    if (!cardGroup) return;
    const gap = Number.parseFloat(window.getComputedStyle(cardGroup).gap) || POST_CAROUSEL.DEFAULT_GAP_PX;
    const step = (firstCard?.getBoundingClientRect().width || POST_CAROUSEL.DEFAULT_CARD_WIDTH_PX) + gap;
    const cycleWidth = track.scrollWidth / 2;
    let nextOffset = currentOffset + direction * step;

    if (nextOffset < -cycleWidth) nextOffset += cycleWidth;
    if (nextOffset > 0) nextOffset -= cycleWidth;

    setManualOffset(nextOffset);
    setManualMode(true);
  };

  useEffect(() => {
    const fetchPosts = async (): Promise<void> => {
      try {
        const res = await client.get<ApiResponse<Post[]>>(API_ENDPOINTS.POSTS);
        setPosts(res.data.data);
      } catch (err: unknown) {
        setError(getErrorMessage(err, POSTS_STRINGS.LOAD_ERROR));
      } finally {
        setLoading(false);
      }
    };

    void fetchPosts();
  }, []);

  return (
    <div>
      <NavigationBar />
      <div className="page posts-page">
        <h1>{POSTS_STRINGS.TITLE}</h1>

        {loading && <LoadingState label={POSTS_STRINGS.LOADING} />}
        {error && <p className="error-text">{error}</p>}

        {!loading && !error && posts.length === 0 && (
          <p className="empty-state">{POSTS_STRINGS.EMPTY}</p>
        )}

        {!loading && !error && posts.length > 0 && (
          <>
            <div className="post-marquee" role="region" aria-label={POSTS_STRINGS.REGION_LABEL}>
              <div
                ref={trackRef}
                className={`post-track${manualMode ? " post-track-manual" : ""}`}
                style={manualMode ? { transform: `translateX(${manualOffset}px)` } : undefined}
              >
                <div className="post-card-group">
                  {posts.map((post, index) => (
                    <PostCard key={post.id} post={post} index={index} />
                  ))}
                </div>
                <div className="post-card-group" aria-hidden="true">
                  {posts.map((post, index) => (
                    <PostCard key={`duplicate-${post.id}`} post={post} index={index} duplicate />
                  ))}
                </div>
              </div>
            </div>
            <div className="post-controls" aria-label={POSTS_STRINGS.NAVIGATION_LABEL}>
              <button type="button" className="post-control" aria-label={POSTS_STRINGS.MOVE_LEFT} title={POSTS_STRINGS.MOVE_LEFT} onClick={() => movePosts(-1)}>
                {POSTS_STRINGS.MOVE_LEFT_ICON}
              </button>
              <button type="button" className="post-control" aria-label={POSTS_STRINGS.MOVE_RIGHT} title={POSTS_STRINGS.MOVE_RIGHT} onClick={() => movePosts(1)}>
                {POSTS_STRINGS.MOVE_RIGHT_ICON}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Posts;