import axios from "axios";

const API = axios.create({
  baseURL: "https://mern-task-tracker-i9uu.onrender.com/api",
});

export default API;
