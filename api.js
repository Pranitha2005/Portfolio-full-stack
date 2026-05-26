import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 10000,
});

export const getProjects = (params) => API.get("/projects", { params });
export const getProject = (id) => API.get(`/projects/${id}`);
export const getSkills = () => API.get("/skills");
export const sendContact = (data) => API.post("/contact", data);

export default API;
