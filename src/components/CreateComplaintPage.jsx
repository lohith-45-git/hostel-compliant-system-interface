import { useState } from "react";

import API from "../api/client";

const problems = {

  hostel: [
    "Room cleaning issue",
    "Fan not working",
    "Light problem",
    "Water leakage",
    "others",
  ],

  mess: [
    "Food quality bad",
    "Food not available",
    "Hygiene issue",
    "others",
  ],
};

export default function CreateComplaint() {

  const [category, setCategory] =
    useState("hostel");

  const [problem, setProblem] =
    useState("");

  const [desc, setDesc] =
    useState("");

  const [priority, setPriority] =
    useState("Medium");

  const submit = async () => {

    if (!problem || !desc) {
      alert("Please fill all fields");
      return;
    }

    try {

      const response =
        await API.post(
          "/complaint",
          {
            title: problem,
            description: desc,
            category: category,
            priority: priority,
            owner:
              localStorage.getItem(
                "username"
              ) || "student",
          }
        );

      console.log(response.data);

      alert(
        "Complaint submitted successfully"
      );

      setProblem("");
      setDesc("");
      setPriority("Medium");

    } catch (err) {

      console.log(err);

      alert(
        "Failed to submit complaint"
      );
    }
  };

  return (

    <div className="card">

      <h2>Create Complaint</h2>

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option value="hostel">
          Hostel
        </option>

        <option value="mess">
          Mess
        </option>
      </select>

      <select
        value={problem}
        onChange={(e) =>
          setProblem(e.target.value)
        }
      >
        <option value="">
          Select Problem
        </option>

        {problems[category].map(
          (p, i) => (
            <option
              key={i}
              value={p}
            >
              {p}
            </option>
          )
        )}
      </select>

      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value)
        }
      >
        <option value="Low">
          Low
        </option>

        <option value="Medium">
          Medium
        </option>

        <option value="High">
          High
        </option>

        <option value="Emergency">
          Emergency
        </option>
      </select>

      <textarea
        placeholder="Extra details..."
        value={desc}
        onChange={(e) =>
          setDesc(e.target.value)
        }
      />

      <button onClick={submit}>
        Submit Complaint
      </button>

    </div>
  );
}