import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use(
  (config) => {

    const token =
      localStorage.getItem("token");

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,

  (error) => {

    console.log(
      "FULL ERROR:",
      error
    );

    console.log(
      "BACKEND:",
      error.response?.data
    );

    console.log(
      "MESSAGE:",
      error.message
    );

    return Promise.reject(error);
  }
);

export default API;