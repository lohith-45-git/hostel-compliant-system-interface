import { useState } from "react";
import API from "../api/client";

export default function CreateRoom() {
  const [number, setNumber] = useState("");
  const [capacity, setCapacity] = useState("");

  const submit = async () => {
    await API.post("/rooms", {
      number: parseInt(number),
      capacity: parseInt(capacity),
    });

    alert("Room added");
    setNumber("");
    setCapacity("");
  };

  return (
    <div className="card">
      <h2>Add Room</h2>

      <input
        placeholder="Room Number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <input
        placeholder="Capacity"
        value={capacity}
        onChange={(e) => setCapacity(e.target.value)}
      />

      <button onClick={submit}>Add Room</button>
    </div>
  );
}