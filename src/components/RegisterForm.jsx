import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import client from "../api/client";

export default function RegisterForm() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "student",
  });

  const [loading, setLoading] = useState(false);

  const register = async (e) => {

    e.preventDefault();

    if (
      !form.username.trim() ||
      !form.password.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      await client.post(
        "/auth/register",
        form
      );

      alert("Registered Successfully");

      navigate("/login");

    } catch (err) {

      const errorData =
        err.response?.data;

      if (typeof errorData === "string") {

        alert(errorData);

      } else if (errorData?.detail) {

        if (
          Array.isArray(errorData.detail)
        ) {

          alert(
            errorData.detail[0].msg
          );

        } else {

          alert(errorData.detail);
        }

      } else {

        alert("Registration Failed");
      }

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="auth-container">

      <div className="auth-box">

        <div className="auth-left">

          <h1>🏨 Hostel System</h1>

          <p>
            Create your account to manage
            complaints and hostel rooms.
          </p>

        </div>

        <form
          className="auth-form"
          onSubmit={register}
        >

          <h2>Create Account 🚀</h2>

          <p className="auth-subtitle">
            Register to continue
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

          <select
            value={form.role}
            onChange={(e) =>
              setForm({
                ...form,
                role: e.target.value,
              })
            }
          >
            <option value="student">
              Student
            </option>

            <option value="admin">
              Admin
            </option>

          </select>

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Registering..."
              : "Register"}
          </button>

          <p className="auth-link">

            Already have an account?{" "}

            <Link to="/login">
              Login
            </Link>

          </p>

        </form>

      </div>

    </div>
  );
}