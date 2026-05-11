import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

export default function Header() {

  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  if (
    location.pathname === "/login" ||
    location.pathname === "/register"
  ) {
    return null;
  }

  const logout = () => {

    localStorage.clear();

    navigate("/login");
  };

  return (
    <header className="header">

      <h2>🏨 Hostel Complaint System</h2>

      {token && (

        <nav>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/complaints">
            Complaints
          </Link>
          <Link to="/ai">AI Assistant</Link>

          {role === "admin" && (
            <>
              <Link to="/rooms">
                Rooms
              </Link>

            </>
          )}

          {role === "student" && (
            <Link to="/create-complaint">
              Create Complaint
            </Link>
          )}

          <span className="user-badge">
            👤 {username}
          </span>

          <button
            className="danger-btn"
            onClick={logout}
          >
            Logout
          </button>

        </nav>
      )}

    </header>
  );
}