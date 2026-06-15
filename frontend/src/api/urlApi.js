import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api/v1",
});

export const createShortUrl = async (longUrl) => {
  const response = await API.post("/urls", {
    longUrl,
  });

  return response.data.data;
};

export const getAnalytics = async (shortCode) => {
  const response = await API.get(
    `/analytics/${shortCode}`
  );

  return response.data.data;
};