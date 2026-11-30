import type { FormEvent } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client";
import NavigationBar from "../components/NavigationBar";
import { API_URLS, ASK_STRINGS, REQUEST_FIELDS, ROUTES, SEARCH_STRINGS } from "../constant";
import type { ApiResponse, AskResponse, PostSource } from "../types";
import { getErrorMessage } from "../utils/getErrorMessage";

const Search = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<PostSource[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setError("");
    setAnswer("");
    setSources([]);
    setHasSearched(true);

    try {
      const res = await client.post<ApiResponse<AskResponse>>(API_URLS.SEARCH, {
        [REQUEST_FIELDS.QUESTION]: question,
      });
      const { answer, sources } = res.data.data;
      setAnswer(answer);
      setSources(sources || []);
    } catch (err: unknown) {
      setError(getErrorMessage(err, SEARCH_STRINGS.LOAD_ERROR));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <NavigationBar />
      <div className="page">
        <h1>{ASK_STRINGS.TITLE}</h1>

        <form onSubmit={handleSubmit}>
          <input
            className="search-box"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={ASK_STRINGS.QUESTION_PLACEHOLDER}
          />
          <button className="btn" type="submit" disabled={loading}>
            {loading ? ASK_STRINGS.SUBMITTING : ASK_STRINGS.SUBMIT}
          </button>
        </form>

        {error && <p className="error-text">{error}</p>}

        {hasSearched && !loading && !error && !answer && (
          <p className="empty-state">{SEARCH_STRINGS.EMPTY}</p>
        )}

        {answer && (
          <div className="answer-block">
            <p className="answer-text">{answer}</p>

            {sources.length > 0 && (
              <>
                <p className="sources-label">{SEARCH_STRINGS.SOURCES_LABEL}</p>
                <ul className="post-list">
                  {sources.map((s) => (
                    <li key={s.postId}>
                      <Link to={`${ROUTES.POSTS}/${s.postId}`}>{s.title}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;