import { useEffect, useState } from "react";
import API from "../api/client";

export default function RoomList() {
  const [rooms, setRooms] = useState([]);

  const loadRooms = () => {
    API.get("/rooms").then(res => setRooms(res.data));
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const deleteRoom = async (id) => {
    await API.delete(`/rooms/${id}`);
    loadRooms();
  };

  return (
    <div className="page">
      <h2>🏨 Room List</h2>

      {rooms.length === 0 && <p>No rooms available</p>}

      <div className="grid">
        {rooms.map(r => (
          <div className="card room-card" key={r.id}>
            <h3>Room {r.number}</h3>
            <p>Capacity: {r.capacity}</p>

            <button onClick={() => deleteRoom(r.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}