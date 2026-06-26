import axios from "axios";

const API_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: API_URL,
});

// File upload karo
export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.post("/upload/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

// Saari reports fetch karo
export const getReports = async () => {
  const response = await api.get("/reports/");
  return response.data;
};

// Single report fetch karo
export const getReport = async (id) => {
  const response = await api.get(`/reports/${id}`);
  return response.data;
};
