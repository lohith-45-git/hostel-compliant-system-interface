import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import client from "../api/client";

export default function LoginForm() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const login = async (e) => {

    e.preventDefault();

    try {

      const res = await client.post(
        "/auth/login",
        form
      );

      localStorage.setItem(
        "token",
        res.data.access_token
      );

      localStorage.setItem(
        "username",
        res.data.username
      );

      localStorage.setItem(
        "role",
        res.data.role
      );

      navigate("/dashboard");

    } catch (err) {

      alert(
        err.response?.data?.detail ||
        "Login failed"
      );
    }
  };

  return (

    <div className="auth-container">

      <div className="auth-box">

        <div className="auth-left">

          <h1>🏨 Hostel System</h1>

          <p>
            Smart hostel complaint and
            room management platform.
          </p>

        </div>

        <form
          className="auth-form"
          onSubmit={login}
        >

          <h2>Welcome Back 👋</h2>

          <p className="auth-subtitle">
            Login to continue
          </p>

          <input
            type="text"
            placeholder="Enter Username"
            value={form.username}
            onChange={(e) =>
              setForm({
                ...form,
                username: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <button type="submit">
            Login
          </button>

          <p className="auth-link">

            Don't have an account?{" "}

            <Link to="/register">
              Register
            </Link>

          </p>

        </form>

      </div>

    </div>
  );
}