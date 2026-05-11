import {
  Link,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./components/LoginForm";
import Register from "./components/RegisterForm";

import RoomList from "./components/RoomList";

import ComplaintList from "./components/Complaintlist";

import CreateRoomPage from "./components/Createroompage";

import CreateComplaintPage from "./components/Createcomplaintpage";

import EditRoomPage from "./components/Editroompage";

import EditComplaintPage from "./components/Editcomplaintpage";

import Dashboard from "./components/Dashboard";

import Header from "./components/Header";

import ProtectedRoute from "./components/ProtectedRoute";

import AiChatPage from "./components/AiChatPage";

export default function App() {

  const token = localStorage.getItem("token");

  return (
    <>
      {/* Show navbar ONLY after login */}
      
      {token && <Header />}

      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        {/* Public Routes */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/rooms"
            element={<RoomList />}
          />

          <Route
            path="/complaints"
            element={<ComplaintList />}
          />

          <Route
            path="/create-room"
            element={<CreateRoomPage />}
          />

          <Route
            path="/create-complaint"
            element={<CreateComplaintPage />}
          />

          <Route
            path="/edit-room/:id"
            element={<EditRoomPage />}
          />

          <Route
            path="/edit-complaint/:id"
            element={<EditComplaintPage />}
          />

          <Route
            path="/ai"
            element={<AiChatPage />}
          />

        </Route>

      </Routes>
    </>
  );
}