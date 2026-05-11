import { useEffect, useState } from "react";
import API from "../api/client";

export default function Dashboard() {

  const [complaints, setComplaints] = useState([]);

  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {

    try {

      const res = await API.get("/complaints");

      if (role === "student") {

        const filtered = res.data.filter(
          (c) => c.owner === username
        );

        setComplaints(filtered);

      } else {

        setComplaints(res.data);
      }

    } catch (err) {

      console.log(err);
    }
  };

  const total = complaints.length;

  const pending = complaints.filter(
    (c) => c.status === "Pending"
  ).length;

  const resolved = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  const emergency = complaints.filter(
    (c) => c.priority === "Emergency"
  ).length;

  return (

    <div className="page">

      <h1>
        Welcome, {username} 👋
      </h1>

      <p
        style={{
          marginTop: "8px",
          color: "#64748b",
        }}
      >
        Hostel complaint management dashboard
      </p>

      {/* STATS */}

      <div className="grid">

        <div className="card">
          <p className="stat-title">
            Total Complaints
          </p>

          <h1 className="stat-number">
            {total}
          </h1>
        </div>

        <div className="card">
          <p className="stat-title">
            Pending
          </p>

          <h1
            className="stat-number"
            style={{ color: "#f59e0b" }}
          >
            {pending}
          </h1>
        </div>

        <div className="card">
          <p className="stat-title">
            Resolved
          </p>

          <h1
            className="stat-number"
            style={{ color: "#22c55e" }}
          >
            {resolved}
          </h1>
        </div>

        <div className="card">
          <p className="stat-title">
            Emergency
          </p>

          <h1
            className="stat-number"
            style={{ color: "#ef4444" }}
          >
            {emergency}
          </h1>
        </div>

      </div>

      {/* RECENT */}

      <div style={{ marginTop: "40px" }}>

        <h2>
          Recent Complaints
        </h2>

        {complaints.length === 0 && (
          <p
            style={{
              marginTop: "15px",
              color: "#64748b",
            }}
          >
            No complaints available
          </p>
        )}

        {complaints.slice(0, 5).map((c) => (

          <div
            key={c.id}
            className="card complaint-card"
            style={{
              borderLeft:
                c.priority === "Emergency"
                  ? "6px solid red"
                  : "6px solid #2563eb",
            }}
          >

            <h3>{c.title}</h3>

            <p className="complaint-info">
              {c.description}
            </p>

            <div className="complaint-info">

              <p>
                <strong>Status:</strong>{" "}
                {c.status}
              </p>

              <p>
                <strong>Priority:</strong>{" "}
                {c.priority}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}