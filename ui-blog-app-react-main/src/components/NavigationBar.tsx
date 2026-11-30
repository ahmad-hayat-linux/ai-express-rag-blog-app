import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../auth";
import { APP_STRINGS, NAVIGATION_STRINGS, ROUTES } from "../constant";

const NavigationBar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-links">
        <span className="navbar-brand">{APP_STRINGS.BRAND}</span>
        <Link to={ROUTES.POSTS}>{NAVIGATION_STRINGS.POSTS}</Link>
        <Link to={ROUTES.SEARCH}>{NAVIGATION_STRINGS.SEARCH}</Link>
        <Link to={ROUTES.CHAT}>{NAVIGATION_STRINGS.CHAT}</Link>
      </div>
      <div className="navbar-user">
        <span>{user.email || user.name}</span>
        <button className="btn" onClick={handleLogout}>
          {NAVIGATION_STRINGS.SIGN_OUT}
        </button>
      </div>
    </nav>
  );
};

export default NavigationBar;