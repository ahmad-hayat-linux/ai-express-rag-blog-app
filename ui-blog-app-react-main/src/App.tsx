import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import Search from "./pages/Search";
import Chat from "./pages/Chat";
import { ROUTES } from "./constant";

const App = () => {
  return (
    <Routes>
      <Route path={ROUTES.LOGIN} element={<Login />} />

      <Route
        path={ROUTES.POSTS}
        element={
          <ProtectedRoute>
            <Posts />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.POST_DETAIL_PATTERN}
        element={
          <ProtectedRoute>
            <PostDetail />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.SEARCH}
        element={
          <ProtectedRoute>
            <Search />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.CHAT}
        element={
          <ProtectedRoute>
            <Chat />
          </ProtectedRoute>
        }
      />

      <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.POSTS} replace />} />
      <Route path={ROUTES.NOT_FOUND} element={<Navigate to={ROUTES.POSTS} replace />} />
    </Routes>
  );
};

export default App;