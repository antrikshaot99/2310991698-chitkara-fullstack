import axios from "axios";

const API = "http://localhost:3000";

export const analyzeHierarchy = async (data) => {
  const response = await axios.post(
    `${API}/bfhl`,
    data
  );

  return response.data;
};