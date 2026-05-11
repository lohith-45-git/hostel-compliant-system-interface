import { useEffect, useState } from "react";
import API from "../api/client";

export default function ComplaintList() {

  const [data, setData] = useState([]);

  const [filter, setFilter] =
    useState("All");

  const [search, setSearch] =
    useState("");

  const role =
    localStorage.getItem("role");

  const username =
    localStorage.getItem("username");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {

    try {

      const res =
        await API.get("/complaints");

      if (role === "student") {

        const filtered =
          res.data.filter(
            (c) => c.owner === username
          );

        setData(filtered);

      } else {

        setData(res.data);
      }

    } catch (err) {

      console.log(err);
    }
  };

  const resolveComplaint = async (id) => {

    try {

      await API.put(
        `/resolve/${id}`
      );

      fetchComplaints();

    } catch (err) {

      console.log(err);
    }
  };

  const deleteComplaint = async (id) => {

    const confirmDelete =
      window.confirm(
        "Delete this complaint?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await API.delete(
        `/complaint/${id}`
      );

      fetchComplaints();

    } catch (err) {

      console.log(err);
    }
  };

  const getStatusColor = (status) => {

    if (status === "Pending") {
      return "orange";
    }

    if (status === "Resolved") {
      return "green";
    }

    return "gray";
  };

  const getPriorityColor = (priority) => {

    if (priority === "Emergency") {
      return "red";
    }

    if (priority === "High") {
      return "orange";
    }

    if (priority === "Medium") {
      return "blue";
    }

    return "green";
  };

  const filteredData = data.filter((c) => {

    const matchesFilter =
      filter === "All"
        ? true
        : c.status === filter;

    const matchesSearch =
      c.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      c.category
        .toLowerCase()
        .includes(search.toLowerCase());

    return (
      matchesFilter &&
      matchesSearch
    );
  });

  return (

    <div className="page">

      <h2>📋 Complaints</h2>

      {/* FILTER + SEARCH */}

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >

        {/* FILTER */}

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >

          <option value="All">
            All
          </option>

          <option value="Pending">
            Pending
          </option>

          <option value="Resolved">
            Resolved
          </option>

        </select>

        {/* SEARCH */}

        <input
          type="text"
          placeholder="Search complaints..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* EMPTY */}

      {filteredData.length === 0 && (
        <p>No complaints found</p>
      )}

      {/* COMPLAINTS */}

      <div className="grid">

        {filteredData.map((c) => (

          <div
            className="card"
            key={c.id}
            style={{
              borderLeft: `6px solid ${getPriorityColor(
                c.priority
              )}`,
            }}
          >

            <h3>{c.title}</h3>

            <p>{c.description}</p>

            <p>
              <strong>Category:</strong>{" "}
              {c.category}
            </p>

            <p>
              <strong>Priority:</strong>{" "}

              <span
                style={{
                  color:
                    getPriorityColor(
                      c.priority
                    ),
                  fontWeight: "bold",
                }}
              >
                {c.priority}
              </span>
            </p>

            <p>
              <strong>Status:</strong>{" "}

              <span
                style={{
                  color:
                    getStatusColor(
                      c.status
                    ),
                  fontWeight: "bold",
                }}
              >
                {c.status}
              </span>
            </p>

          

            {/* ADMIN RESOLVE */}

            {role === "admin" &&
              c.status !== "Resolved" && (

                <button
                  onClick={() =>
                    resolveComplaint(c.id)
                  }
                >
                  Resolve
                </button>
              )}

            {/* DELETE */}

            <button
              onClick={() =>
                deleteComplaint(c.id)
              }
              style={{
                marginLeft: "10px",
              }}
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}